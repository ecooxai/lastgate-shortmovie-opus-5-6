// Body inertia. The keyed poses say where the hips go; this layer lets the back, head and free arms react to it.
// The world acceleration of the hips is turned into the body's own frame and drives three damped springs.
import {mm,mul3,T,Tv,RX,RY,RZ,xp,xv,inv,add,sub} from './m.mjs';
const E=r=>mul3(RY(r[1]),RX(r[0]),RZ(r[2])); const HZ=120, soft=(x,m)=>m*Math.tanh(x/m);
const PARTS={back:{w:13,z:.42,g:80,m:11},head:{w:19,z:.34,g:180,m:17},arm:{w:10,z:.30,g:110,m:30}};
export function withLag(H,t0,t1,k=1){
 let tab=null; const poseOf=h=>h.H||h;
 const build=()=>{ const a=t0-.35,n=Math.ceil((t1-a+.05)*HZ)+1; const P=[],I=[]; for(let i=0;i<n;i++){const h=poseOf(H(a+i/HZ)); const M=mm(h.root,mul3(Tv(h.pel||[0,.95,0]),E(h.pelR||[0,0,0]))); P.push(xp(M,[0,0,0])); I.push(inv(M));}
  const S={}; for(const q in PARTS)S[q]={x:[0,0],v:[0,0],out:new Float32Array(n*2)};
  for(let i=0;i<n;i++){ const p=P[Math.max(0,i-1)],c=P[i],q=P[Math.min(n-1,i+1)]; let A=[0,0,0]; const live=i&&i<n-1&&a+(i-1)/HZ>=t0&&a+(i+1)/HZ<=t1+.02; for(let j=0;j<3;j++)A[j]=live?(q[j]-2*c[j]+p[j])*HZ*HZ:0; A=A.map(v=>isFinite(v)?soft(v,260):0); const L=xv(I[i],A).map(v=>isFinite(v)?v:0);
   const drive=[-(L[2]-.40*L[1]),L[0]]; // pitch: pushed forward leaves the top behind, a landing folds it forward; roll: sideways push
   for(const s in PARTS){const c=PARTS[s],o=S[s]; for(let d=0;d<2;d++){ o.v[d]+=(-c.w*c.w*o.x[d]-2*c.z*c.w*o.v[d]+c.g*drive[d])/HZ; o.x[d]+=o.v[d]/HZ; o.out[i*2+d]=soft(o.x[d],c.m); } } }
  tab={a,n,S}; };
 const at=(s,t)=>{const u=Math.max(0,Math.min(tab.n-1.001,(t-tab.a)*HZ)),i=u|0,f=u-i,o=tab.S[s].out; return[(o[i*2]*(1-f)+o[i*2+2]*f)*k,(o[i*2+1]*(1-f)+o[i*2+3]*f)*k];};
 const plus=(v,d)=>{v=v||[0,0,0];return[v[0]+d[0],v[1],v[2]+d[1]];};
 const f=t=>{ if(!tab)build(); const r=H(t),h={...poseOf(r)}; const b=at('back',t),e=at('head',t),m=at('arm',t); h.spine=plus(h.spine,b); h.head=plus(h.head,e); for(const s of['armL','armR'])if(h[s]&&!h[s].hand&&h[s].sh)h[s]={...h[s],sh:[h[s].sh[0]+m[0],h[s].sh[1],h[s].sh[2]+Math.abs(m[1])*.5+Math.abs(m[0])*.25]}; return r.H?{...r,H:h}:h; };
 f.lagAt=t=>{if(!tab)build();return{back:at('back',t),head:at('head',t),arm:at('arm',t)};}; return f; }
// makes s.H lag from the moment a shot defines it, so the cape and the camera see the same body
export function lagShot(s,k){ if(s._lag)return; s._lag=1; let h=s.H; Object.defineProperty(s,'H',{configurable:true,enumerable:true,get:()=>h,set:f=>{h=withLag(f,s.t0,s.t1,k);}}); }
