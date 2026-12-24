// Turns the film's procedural models, materials and set layouts into small binary bundles for the browser.
//   node tools/export-assets.mjs            all bundles, one process each
//   node tools/export-assets.mjs avenue     one bundle
import fs from 'node:fs'; import {spawn} from 'node:child_process'; import {fileURLToPath} from 'node:url';
const OUT=new URL('../public/assets/',import.meta.url).pathname; fs.mkdirSync(OUT,{recursive:true});
// [pattern, share of triangles kept, largest error relative to the mesh size, share kept in the far version (0 = none)]
const HERO=[[/^h_(helm)$/,.022,.004,.12],[/^h_chest$/,.022,.004,.12],[/^h_paul$/,.022,.004,.14],[/^h_visorb?$/,.05,.004,.2],[/^h_(uarm|farm|thigh|shin|pelvis|abd)$/,.05,.005,.14],[/^h_(fist|open|relax|foot)$/,.09,.006,.15],[/^h_(hilt|helmglow)$/,1,0,0],[/^bs\d+$/,1,0,0],[/^e_head$/,.022,.004,.12],[/^e_back$/,.06,.004,.15],[/^sphere$/,1,0,0]];
const BUNDLES={
 hero:{rules:HERO},
 robot:{rules:[[/^r_(chest|head|cleaver|paul)$/,.055,.004,.10],[/^r_(petal|fing|claw|palm|stack|plate)$/,.10,.006,.12],[/^r_(pistA|pistB|eyes|core|rails|cables)$/,1,0,0],[/^r_/,.075,.005,.10]]},
 hunter:{rules:[[/^n_(hook|leg|jaw|tail)$/,.05,.006,.15],[/^n_/,.045,.005,.12]]},
 avenue:{layout:'avenue',rules:[[/^b\d$/,.50,.0012,.16],[/^car[23]$/,.05,.004,.1],[/^car[01]$/,.10,.004,.1],[/^rub\d$/,.045,.02,.12],[/^t\d$/,.40,.002,.2],[/^bk\d$/,.30,.003,.15],[/^p_bags$/,.10,.01,0],[/^(p_|k_|walk|road|w_sheet)/,1,0,0],[/^g_(frame|door)$/,.05,.003,.15],[/^g_hall$/,1,0,0]]},
 bridge:{layout:'bridge',rules:[[/^o_(bridge|deck|dress|water)$/,1,0,0],[/^b_main$/,.08,.004,.2],[/^b_/,.10,.005,0]]},
 ship:{rules:[[/^ship$/,.07,.003,.12]]},
 breach:{layout:'breach',rules:[[/^w_seg$/,.45,.0012,.2],[/^w_far$/,1,.0008,.25],[/^w_(ground|deck)$/,1,0,0]]},
 folk:{rules:[]},
 titan:{layout:'heart',rules:[[/^t[ts]_/,1,0,0],[/^x_/,.7,.001,0]]},
};
const which=process.argv[2];
if(!which){ const t=Date.now(); const run=n=>new Promise(r=>spawn(process.execPath,[fileURLToPath(import.meta.url),n],{stdio:'inherit'}).on('exit',c=>r(c)));
 const todo=Object.keys(BUNDLES).concat('meta'); let bad=0; await Promise.all([0,1,2].map(async()=>{while(todo.length)bad+=await run(todo.shift());})); console.log('all bundles',((Date.now()-t)/1000).toFixed(1)+' s',bad?'FAILED '+bad:'ok'); process.exit(bad?1:0); }
const {buildWorld}=await import('../../js/world.mjs'); const W=buildWorld({part:5}),P=W.P;
if(which==='meta'){ const keep=['type','base','base2','rough','metal','emis','scale','dirt','wear','bump','p'];
 fs.writeFileSync(OUT+'materials.json',JSON.stringify({off:W.off,M:W.M.map(m=>{const o={};for(const k of keep)if(m[k]!==undefined)o[k]=m[k];return o;}),shards:W.SH.map(({u,home})=>({u,home}))}));
 console.log('materials',W.M.length,'shards',W.SH.length,JSON.stringify(W.SH[0]).slice(0,120)); process.exit(0); }
const {MeshoptSimplifier:Sm}=await import('meshoptimizer/simplifier'), {MeshoptEncoder:En}=await import('meshoptimizer/encoder'); await Sm.ready; await En.ready;
// one vertex per (vertex, material slot), so a slot can live in the vertex data
function split(m){ const map=new Map(),src=[],slot=[],idx=new Uint32Array(m.idx.length); for(let t=0;t<m.mat.length;t++)for(let k=0;k<3;k++){const v=m.idx[t*3+k],key=v*256+m.mat[t];let i=map.get(key);if(i===undefined){i=src.length;map.set(key,i);src.push(v);slot.push(m.mat[t]);}idx[t*3+k]=i;} return{src,slot,idx}; }
function reduce(m,share,err){ const s=split(m),n=s.src.length; let idx=s.idx; if(share<1){ const pos=new Float32Array(n*3),at=new Float32Array(n*4); for(let i=0;i<n;i++){const v=s.src[i];pos.set(m.pos.subarray(v*3,v*3+3),i*3);at.set(m.nrm.subarray(v*3,v*3+3),i*4);at[i*4+3]=Math.min(1,m.attr[v*2]);}
   const want=Math.max(24,Math.round(idx.length/3*share))*3; idx=Sm.simplifyWithAttributes(idx,pos,3,at,4,[.35,.35,.35,.08],null,want,err*4,['Prune','Permissive'])[0]; } return{s,idx}; }
const chunks=[]; let off=0; const push=b=>{const o=off;chunks.push(Buffer.from(b.buffer,b.byteOffset,b.byteLength));off+=b.byteLength;const p=(4-off%4)%4;if(p){chunks.push(Buffer.alloc(p));off+=p;}return[o,b.byteLength];};
function pack(m,{s,idx}){ const I=idx.slice(); const [remap,count]=En.reorderMesh(I,true,true); const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]; for(let i=0;i<s.src.length;i++){if(remap[i]===0xffffffff)continue;for(let k=0;k<3;k++){const q=m.pos[s.src[i]*3+k];lo[k]=Math.min(lo[k],q);hi[k]=Math.max(hi[k],q);}}
 const V=new Uint8Array(count*12),d=new DataView(V.buffer); for(let i=0;i<s.src.length;i++){const j=remap[i];if(j===0xffffffff)continue;const v=s.src[i],o=j*12;for(let k=0;k<3;k++)d.setUint16(o+k*2,Math.round((m.pos[v*3+k]-lo[k])/Math.max(1e-9,hi[k]-lo[k])*65535),true);V[o+6]=s.slot[i];V[o+7]=Math.round(Math.max(0,Math.min(1,m.attr[v*2+1]))*255);for(let k=0;k<3;k++)d.setInt8(o+8+k,Math.round(Math.max(-1,Math.min(1,m.nrm[v*3+k]))*127));V[o+11]=Math.round(Math.max(0,Math.min(1,m.attr[v*2]))*255);}
 return{v:count,t:I.length/3,lo:lo.map(x=>+x.toFixed(6)),hi:hi.map(x=>+x.toFixed(6)),vb:push(En.encodeVertexBuffer(V,count,12)),ib:push(En.encodeIndexBuffer(new Uint32Array(I),I.length,4))}; }
// people who run: body, head, hair and eyes of one pose in one mesh, so that a person is one draw
if(which==='folk'){ const {one,headAt,Q,RAISED,hair}=await import('./folk.mjs'); const {peopleParts,EYES}=await import('../../js/people.mjs'); const {T,RX,RY,S,mul3}=await import('../../js/m.mjs'); const H={};peopleParts(H,v=>v<5); const man={meshes:{},layouts:{}};let n0=0,n1=0; const T0=Date.now();
 const part=(m,share,err,M,slot)=>{const {s,idx}=reduce(m,share,err);const pos=[],nrm=[],at=[],mt=[],map=new Map(),I=[];for(let t=0;t<idx.length;t+=3){for(let k=0;k<3;k++){const i=idx[t+k];let j=map.get(i);if(j===undefined){j=pos.length/3;map.set(i,j);const v=s.src[i],p=[0,1,2].map(q=>m.pos[v*3+q]),n=[0,1,2].map(q=>m.nrm[v*3+q]);if(M){const L=Math.hypot(M[0],M[4],M[8]);pos.push(...[0,1,2].map(r=>M[r*4]*p[0]+M[r*4+1]*p[1]+M[r*4+2]*p[2]+M[r*4+3]));nrm.push(...[0,1,2].map(r=>(M[r*4]*n[0]+M[r*4+1]*n[1]+M[r*4+2]*n[2])/L));}else{pos.push(...p);nrm.push(...n);}at.push(m.attr[v*2],m.attr[v*2+1]);mt.push(slot(s.slot[i]));}I.push(j);}}return{pos,nrm,at,mt,I};};
 const glue=L=>{const o={pos:[],nrm:[],attr:[],idx:[],slot:[]};for(const p of L){const b=o.pos.length/3;for(const x of p.pos)o.pos.push(x);for(const x of p.nrm)o.nrm.push(x);for(const x of p.at)o.attr.push(x);for(const x of p.mt)o.slot.push(x);for(const x of p.I)o.idx.push(x+b);}const n=o.pos.length/3;return[{pos:Float32Array.from(o.pos),nrm:Float32Array.from(o.nrm),attr:Float32Array.from(o.attr)},{s:{src:Uint32Array.from({length:n},(_,i)=>i),slot:o.slot},idx:Uint32Array.from(o.idx)}];};
 const eye=(()=>{const pos=[],idx=[];const R=6,C=8;for(let i=0;i<=R;i++)for(let j=0;j<C;j++){const a=i/R*Math.PI,b=j/C*6.2832;pos.push(Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b));}for(let i=0;i<R;i++)for(let j=0;j<C;j++){const a=i*C+j,b=i*C+(j+1)%C;idx.push(a,b,a+C,b,b+C,a+C);}return{pos:Float32Array.from(pos),nrm:Float32Array.from(pos),attr:new Float32Array(pos.length/3*2),idx:Uint32Array.from(idx),mat:new Uint16Array(idx.length/3)};})();
 for(let v=0;v<5;v++)for(let u=0;u<(RAISED.includes(v)?2:1);u++)for(let q=0;q<(u?4:Q);q++){ const b=one(v,q,u),a=headAt(v,q,u),M=mul3(T(a.p[0],a.p[1]-.028,a.p[2]),RY(a.ry),RX(-4),S(a.s)),hr=v===1||v===4?hair(v,q,u):null,e=EYES(v); const make=(kb,kh,kr,er)=>glue([part(b,kb,er,null,x=>x),part(H['fh'+v],kh,er,M,()=>1),...(v===2?[]:[part(hr||H['fr'+v],hr?kr*8:kr,er,M,x=>x?0:3)]),...(kh>.02?[-1,1].map(s=>part(eye,1,0,mul3(M,T(s*e.x,e.y,e.z),S(e.r)),()=>2)):[])]);
  const near=make(.055,.020,.014,.012),far=make(.014,.006,.005,.05); const k=(u?'fu':'fk')+v+'_'+q; man.meshes[k]=pack(...near);man.meshes[k].far=pack(...far);n0+=b.idx.length/3;n1+=man.meshes[k].t; if(q===0)console.log(k,b.idx.length/3,H['fh'+v].idx.length/3,H['fr'+v].idx.length/3,'->',man.meshes[k].t,man.meshes[k].far.t,((Date.now()-T0)/1000).toFixed(1)+' s'); }
 const bin=Buffer.concat(chunks);fs.writeFileSync(OUT+'folk.bin',bin);fs.writeFileSync(OUT+'folk.json',JSON.stringify(man));console.log('folk',n0,'->',n1,'tris',(bin.length/1e6).toFixed(2)+' MB',((Date.now()-T0)/1000).toFixed(1)+' s');process.exit(0); }
const B=BUNDLES[which],man={meshes:{},layouts:{}}; let t0=0,t1=0,t2=0; const T=Date.now();
const need=new Set(Object.keys(P).filter(k=>B.rules.some(([r])=>r.test(k)))); // layouts can also name meshes that live in another bundle
for(const k of need){ const m=P[k]; if(!m||!m.idx.length)continue; const [,share,err,far]=B.rules.find(([r])=>r.test(k)); const a=reduce(m,share,err); man.meshes[k]=pack(m,a); t0+=m.idx.length/3;t1+=man.meshes[k].t; if(far){const f=reduce(m,share*far,err*6);man.meshes[k].far=pack(m,f);t2+=man.meshes[k].far.t;} }
// ---- where everything stands
const round=(a,n=4)=>Array.from(a,x=>+x.toFixed(n)); const layout=(name,list)=>{const names=[...new Set(list.map(q=>q.mesh))];const f=new Float32Array(list.length*20);list.forEach((q,i)=>{f.set(q.M,i*20);f[i*20+12]=names.indexOf(q.mesh);f[i*20+13]=typeof q.mat==='number'?q.mat:q.glow?-1:W.off[q.mat];f[i*20+14]=(q.seed||0)%997;const c=q.glow?[...q.glow,0]:q.cus||[0,0,0,0];f.set(c,i*20+15);});man.layouts[name]={names,count:list.length,at:push(new Uint8Array(f.buffer))};};
if(B.layout==='avenue')layout('avenue',W.place().map(q=>({...q,M:q.m0})));
else if(B.layout){ const {makeShots}=await import('../../js/shots.mjs'); const shots=makeShots(W.SH); const grab=(name,t)=>{const s=shots.find(q=>q.name===name);globalThis.filmT=t;try{s.init(s);}catch(e){console.log('init',name,e.message);}const o=s.f(s,t);return{ex:(o.ex||[]).filter(e=>e.mesh&&e.M&&P[e.mesh]&&!/^(bs|h_|e_|beam)/.test(e.mesh)),look:s.look,cam:o.cam,bones:o};};
 const take=(name,shot,t)=>{const g=grab(shot,t);layout(name,g.ex);man.layouts[name].look=g.look;const c={};g.ex.forEach(q=>c[q.mesh]=(c[q.mesh]||0)+1);console.log(which,shot,g.ex.length,JSON.stringify(c).slice(0,700));};
 if(B.layout==='bridge')take('bridge','31_two',61); if(B.layout==='breach'){take('breach','41_wall',92);} if(B.layout==='heart'){take('heart','57_bridge',137);take('star','58_star',142);} }
const bin=Buffer.concat(chunks); fs.writeFileSync(OUT+which+'.bin',bin); fs.writeFileSync(OUT+which+'.json',JSON.stringify(man));
console.log(which.padEnd(8),Object.keys(man.meshes).length,'meshes',t0,'->',t1,'tris, far',t2,'|',(bin.length/1e6).toFixed(2)+' MB',((Date.now()-T)/1000).toFixed(1)+' s'); process.exit(0);
