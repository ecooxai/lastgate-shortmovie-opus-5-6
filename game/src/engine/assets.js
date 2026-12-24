// loads the packed film models: 12-byte vertices + meshopt compression, see tools/export-assets.mjs
import * as THREE from 'three/webgpu';
import {MeshoptDecoder} from 'meshoptimizer/decoder';
export const meshes={}, layouts={}, table={off:null,M:null,shards:null}; const got={};
const base=import.meta.env.BASE_URL+'assets/';
// three tries for each file; the error says that it was the network
export async function get(url,kind){ for(let n=0;;n++){ try{const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);return await r[kind]();}catch(e){if(n>1){const x=new Error('download failed: '+url+' ('+e.message+')');x.net=true;throw x;}await new Promise(r=>setTimeout(r,500+n*1200));} } }
export async function loadMaterials(){ const j=await get(base+'materials.json','json'); Object.assign(table,j); }
function geo(bin,m){ const vb=new Uint8Array(m.v*12); MeshoptDecoder.decodeVertexBuffer(vb,m.v,12,bin.subarray(m.vb[0],m.vb[0]+m.vb[1])); const ib=new Uint8Array(m.t*12); MeshoptDecoder.decodeIndexBuffer(ib,m.t*3,4,bin.subarray(m.ib[0],m.ib[0]+m.ib[1]));
 const u16=new Uint16Array(vb.buffer),i8=new Int8Array(vb.buffer),P=new Float32Array(m.v*3),N=new Int8Array(m.v*4),S=new Uint8Array(m.v*4); const sx=m.hi.map((h,k)=>(h-m.lo[k])/65535);
 for(let i=0;i<m.v;i++){const a=i*6,b=i*12;P[i*3]=m.lo[0]+u16[a]*sx[0];P[i*3+1]=m.lo[1]+u16[a+1]*sx[1];P[i*3+2]=m.lo[2]+u16[a+2]*sx[2];N[i*4]=i8[b+8];N[i*4+1]=i8[b+9];N[i*4+2]=i8[b+10];S[i*4]=vb[b+6];S[i*4+1]=vb[b+7];S[i*4+2]=vb[b+11];}
 const i32=new Uint32Array(ib.buffer),idx=m.v<65536?Uint16Array.from(i32):i32; const c=[0,1,2].map(k=>(m.lo[k]+m.hi[k])/2),r=Math.hypot(...[0,1,2].map(k=>(m.hi[k]-m.lo[k])/2));
 return{pos:new THREE.BufferAttribute(P,3),nrm:new THREE.BufferAttribute(N,4,true),slot:new THREE.BufferAttribute(S,4,true),index:new THREE.BufferAttribute(idx,1),tris:m.t,c,r,lo:m.lo,hi:m.hi}; }
export async function loadBundle(name,onBytes){ return got[name]??=load(name,onBytes).catch(e=>{delete got[name];throw e;}); }
async function load(name,onBytes){ await MeshoptDecoder.ready; const [man,buf]=await Promise.all([get(base+name+'.json','json'),get(base+name+'.bin','arrayBuffer')]); onBytes?.(buf.byteLength); const bin=new Uint8Array(buf);
 for(const [k,m] of Object.entries(man.meshes)){meshes[k]=geo(bin,m);if(m.far)meshes[k].far=geo(bin,m.far);}
 for(const [k,l] of Object.entries(man.layouts))layouts[k]={...l,data:new Float32Array(buf.slice(l.at[0],l.at[0]+l.at[1]))}; }
// extra geometry made in the browser, same vertex format
export function addMesh(name,{pos,nrm,idx,slot=0,wear=null}){ const v=pos.length/3,N=new Int8Array(v*4),S=new Uint8Array(v*4);const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<v;i++){for(let k=0;k<3;k++){N[i*4+k]=Math.round(nrm[i*3+k]*127);lo[k]=Math.min(lo[k],pos[i*3+k]);hi[k]=Math.max(hi[k],pos[i*3+k]);}S[i*4]=slot;if(wear){S[i*4+2]=wear[i*2]*255;S[i*4+1]=wear[i*2+1]*255;}}
 meshes[name]={pos:new THREE.BufferAttribute(new Float32Array(pos),3),nrm:new THREE.BufferAttribute(N,4,true),slot:new THREE.BufferAttribute(S,4,true),index:new THREE.BufferAttribute(v<65536?new Uint16Array(idx):new Uint32Array(idx),1),tris:idx.length/3,c:[0,1,2].map(k=>(lo[k]+hi[k])/2),r:Math.hypot(...[0,1,2].map(k=>(hi[k]-lo[k])/2)),lo,hi}; }
