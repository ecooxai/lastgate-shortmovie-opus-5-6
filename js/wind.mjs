// loose paper and ash caught in the storm. positions are a pure function of time, wrapped in a box that follows the camera
import {B} from './geo.mjs'; import {mul3,T,RX,RY,RZ,S,rng} from './m.mjs';
export function sheetParts(P,C){ const mk=(w,h,bend,col,seed)=>{const r=rng(seed);const b=new B();const n=7;for(let i=0;i<n;i++){const u=(i+.5)/n-.5;b.box([0,0,0],[w*.5,.0012,h/n*.53],0,col,mul3(T(0,bend*(u*u*4)+.012*r(),u*h),RX(-bend*u*8/h*57.3*.5)));}return b.done();}; P.w_sheet=mk(.21,.30,.045,C.SLAB,3); P.w_sheet2=mk(.30,.42,-.07,C.SLAB,9); P.w_ash=mk(.05,.07,.012,C.DRK,5); }
const wrap=(v,a,n)=>{const q=(v-a)/n;return a+(q-Math.floor(q))*n;}, edge=(v,a,n)=>{const u=(v-a)/n;return Math.min(1,Math.max(0,(Math.min(u,1-u)-.03)/.07));};
export function windPaper(cam,t,o={}){ const out=[],r=rng(o.seed||611),n=o.n||62,bx=[22,7.5,24]; const W=o.wind||[1.5,0,-4.6];
 for(let i=0;i<n;i++){ const a=[r()*bx[0],r()*bx[1],r()*bx[2]],k=.6+r()*.8,f1=.5+r()*.9,f2=1.1+r()*1.6,ph=r()*6.28,p2=r()*6.28,type=r(),sp=90+r()*260,ax=r();
  const lo=[cam[0]-bx[0]/2,.03,cam[2]-bx[2]/2]; const x=wrap(a[0]+W[0]*k*t+1.1*Math.sin(f1*t+ph),lo[0],bx[0]), y0=.05+bx[1]*Math.pow(a[1]/bx[1],1.5), y=Math.max(.05,y0+.55*Math.sin(f1*1.3*t+p2)+.25*Math.sin(f2*2*t)), z=wrap(a[2]+W[2]*k*t+.5*Math.sin(f2*t+p2),lo[2],bx[2]);
  const d=Math.hypot(x-cam[0],y-cam[1],z-cam[2]); const s=edge(x,lo[0],bx[0])*edge(z,lo[2],bx[2])*Math.min(1,Math.max(0,(d-1.3)/.6)); if(s<.01)continue;
  out.push({mesh:type<.46?'w_sheet':type<.70?'w_sheet2':'w_ash',M:mul3(T(x,y,z),RY(ph*57+sp*.35*t),RX(sp*t*(ax<.5?1:-1)),RZ(40*Math.sin(f2*2.2*t+ph)),S(s)),seed:i}); } return out; }
