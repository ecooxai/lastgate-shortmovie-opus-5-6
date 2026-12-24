// Engine whose picture work (path tracing, denoising, grading) runs on the GPU through Metal. The scene, the acceleration trees and all films stay in the
// WebAssembly memory, which the GPU sees directly, so nothing is copied. A stage without a kernel falls back to the CPU threads.
import {Engine} from '../js/engine.mjs'; import {createRequire} from 'node:module'; import {fileURLToPath} from 'node:url'; import path from 'node:path';
export const here=path.dirname(fileURLToPath(import.meta.url)); export const metal=createRequire(import.meta.url)('./metal_addon.node'); const CPU=new Set((process.env.GPU_SKIP||'').split(',').filter(Boolean).map(Number)); const SYNC=!!process.env.FILMT;
const K={4:'k_demod',5:'k_despike',6:'k_despike_back',7:'k_temporal',8:'k_atrous',9:'k_compose',11:'k_bloom_down',12:'k_bloom_up',13:'k_streak',14:'k_finish',16:'k_blur',17:'k_sss',19:'k_clean',20:'k_aa'};
const [TGX,TGY]=(process.env.TG||'2,16').split(',').map(Number);
export class GpuEngine extends Engine{
 constructor(o){ super(o); const X=this.x,s=this.s={nInst:0,nLight:0,nVol:0,adapt:0,boost:1,lit:1,vs:16}; const hook=(n,f)=>(...a)=>{f(...a);return X[n](...a);};
  this.x={...X,set_film:hook('set_film',(w,h,c)=>{s.W=w;s.H=h;s.film=c;}),set_render:hook('set_render',(a,b,c)=>{s.spp=a;s.frame=b+(+process.env.SEED||0);s.bounces=c;}),set_lit:hook('set_lit',(a,b)=>{s.lit=a;s.vs=b;}),set_adapt:hook('set_adapt',a=>s.adapt=a),set_boost:hook('set_boost',a=>s.boost=a),set_inst:hook('set_inst',(p,n)=>{s.inst=p;s.nInst=n;}),set_nlight:hook('set_nlight',n=>s.nLight=n),set_nvol:hook('set_nvol',n=>s.nVol=n),set_env:hook('set_env',(p,w,h)=>{s.env=p;s.ew=w;s.eh=h;}),
   motion_tiles:()=>{ if(CPU.has(16)){this.sync();X.motion_tiles();}else this.kernel('k_tiles',(this.W+15)>>4,(this.H+15)>>4,8,8); }};
  this.ab=Buffer.alloc(1024); this.au=new Uint32Array(this.ab.buffer,this.ab.byteOffset,256); this.af=new Float32Array(this.ab.buffer,this.ab.byteOffset,256); this.busy=0; this.gpuMs=0; if(SYNC)process.on('exit',()=>console.log('gpu busy ms',Math.round(this.gpuMs))); }
 initFilm(W,H,n){ super.initFilm(W,H,n); this.name=metal.init(Buffer.from(this.buf),here+'/render.metallib',((W+15)>>4)*H*256+400000+W*H*4+3200000*(84+2*60)+1000000*136); this.cnt=this.hi(4096); console.log('gpu',this.name); }
 setInsts(a){ const p=this.x.alloc_f(0)>>>0,n=(this.x.inst_size()*a.length+63)&~63; super.setInsts(a); this.s.tlas=p+n; }
 setSky(...a){ super.setSky(...a); const f=this.f32,{ew,eh}=this.s,e=(this.s.env>>>0)/4,v=[0,0,0]; let w=0; for(let y=0;y<eh/2;y+=4)for(let x=0;x<ew;x+=4){const c=Math.sin((y+.5)/eh*Math.PI);for(let k=0;k<3;k++)v[k]+=f[e+3*(y*ew+x)+k]*c;w+=c;} this.s.avg=v.map(q=>q/w); }
 args(k){ const u=this.au,f=this.af,s=this.s,X=this.x,H=this.u32; u.set([s.inst,s.nInst,s.tlas,X.light_ptr(),s.nLight,X.mat_ptr(),X.mesh_ptr(0),X.vol_ptr(),s.nVol,s.env,s.ew,s.eh]); f.set(s.avg||[0,0,0],12); u[15]=s.film;u[16]=s.W;u[17]=s.H;f[18]=s.adapt;f[19]=s.boost;u.set([s.lit,s.vs,s.spp,s.frame,s.bounces],20); for(let i=0;i<4;i++)u[25+i]=k[i]||0;
  const cp=(ptr,n,at)=>{const p=(ptr>>>0)/4;for(let i=0;i<n/4;i++)u[at+i]=H[p+i];}; cp(X.cam_ptr(),X.cam_size(),32);cp(X.glob_ptr(),X.glob_size(),96);cp(X.post_ptr(),X.post_size(),144); return this.ab; }
 kernel(name,gx,gy,tx,ty,k=[],ind=0){ metal.run(name,this.args(k),gx,gy,1,tx,ty,ind); this.busy=1; }
 sync(){ if(this.busy){this.gpuMs+=metal.wait();this.busy=0;} }
 run(kind,count,args=[],rows=0,H=0,W=0){ if(kind===1&&!CPU.has(1)){ this.sync(); const t=performance.now(); if(!this.wave(W,H))this.mega(W,H); if(SYNC){this.sync();this.tm('render',t);} return; } this.sync(); super.run(kind,count,args,rows,H,W); }
 mega(W,H){ for(let c=0;c<16;c++){this.kernel('k_render',(W+15)>>4,H,2,16,[c]);metal.commit();} }
 // indirect light in passes over a packed queue of paths. false = more samples than the queue holds, the frame has to be done by mega()
 wave(W,H){ if(process.env.GPU_MEGA)return false; const q=this.cnt,c=q/4; this.u32.fill(0,c,c+8); for(let i=0;i<16;i++){this.kernel('k_wrender',(W+15)>>4,H,TGX,TGY,[i,q]);if(i%4===3)metal.commit();} if(this.s.boost>1){this.kernel('k_prepb',1,1,1,1,[0,q]);this.kernel('k_boost',1,1,64,1,[0,q],q+16);} for(let b=0;b<this.s.bounces;b++){this.kernel('k_prep',1,1,1,1,[b,q]);this.kernel('k_bounce',1,1,64,1,[b,q],q+16);} this.kernel('k_resolve',W,H,8,8,[0,q]); this.sync(); if(this.u32[c]>3200000){console.log('  queue full',this.u32[c]);return false;} return true; }
 rows(kind,args,H,R=8){ if(kind===8&&!CPU.has(8)&&!process.env.PLANAR){ const t=performance.now(),[s,d,st]=args; if(st===1){this.pk=0;this.kernel('k_pack',this.W,H,8,8,[s]);} this.kernel('k_atrous_p',this.W,H,8,8,[this.pk,1-this.pk,st]); this.pk=1-this.pk; if(st===16)this.kernel('k_unpack',this.W,H,8,8,[d,this.pk]); if(SYNC){this.sync();this.tm('k_atrous_p',t);} return; }
  const n=K[kind]; if(!n||CPU.has(kind))return super.rows(kind,args,H,R); const t=performance.now(); const L=args[0]; const w=kind===11||kind===12?(this.W>>L)+1:kind===13?3:this.W; this.kernel(n,w,H,kind===13?3:8,kind===13?8:8,args); if(SYNC){this.sync();this.tm(n,t);} }
 tm(n,t){ if(!this.T){this.T={};process.on('exit',()=>console.log('gpu ms by stage',JSON.stringify(Object.fromEntries(Object.entries(this.T).map(([k,v])=>[k,Math.round(v)])))));} this.T[n]=(this.T[n]||0)+performance.now()-t; }
 grade(p){ const b=super.grade(p); this.sync(); return b; }
}
