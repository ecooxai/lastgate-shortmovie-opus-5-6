import R from './ed.mjs';import fs from 'fs';
let s5=fs.readFileSync('js/shots5.mjs','utf8');if(!/import \{heroInst\}/.test(s5))R('js/shots5.mjs',[["import {pkey,ov,runPose,swordAt} from './pose.mjs';","import {pkey,ov,runPose,swordAt} from './pose.mjs'; import {heroInst} from './herorig.mjs';"]]);
R('js/shots3.mjs',[
["A:{p:[.28,1.15,-.42],d:[-.15,.62,-.75]},B:{p:[-.30,1.0,-.36],d:[.35,.25,-.90]}","A:{p:[.34,1.18,-.30],d:[.42,.82,-.30]},B:{p:[-.36,1.08,-.28],d:[-.50,.76,-.34]}"],
["const Hs=body(k.s,ph,v,o.hb),He0=body({p:[-k.A.p[0],k.A.p[1]]},ph+.25,v,o.eb);const SWs=mm(F,k.f(k.s));",
`const Hs=body(k.s,ph,v,o.hb),He0=body({p:[-k.A.p[0],k.A.p[1]]},ph+.25,v,o.eb);
   // weight: both load before a blow, then the shock runs back through the one who took it. the soldier takes the even ones, the machine the odd ones
   let ls=0,le=0,rs=0,re=0,tw=0;CT.forEach((c,i)=>{const u=t-c.t,B=c.big?1.5:1;if(u<0){const a=Math.exp(-(((u+.10)/.09)**2))*B;ls+=a;le+=a;}else{const a=Math.min(1,u/.035)*Math.exp(-u*6.5)*B;const m=i%2?1:.45;rs+=a*m;re+=a*(1.45-m);tw+=a*(i%2?1:-1);}});
   const jolt=(P,l,r,s)=>{P.pel=[P.pel[0]+.05*tw*s,P.pel[1]-.05*l-.10*r,P.pel[2]+.13*l-.20*r];P.pelR=[P.pelR[0]+7*l-9*r,P.pelR[1]+8*tw*s,P.pelR[2]];P.spine=[P.spine[0]+12*l-15*r,P.spine[1]+9*tw*s,P.spine[2]+5*tw*s];P.head=[P.head[0]-6*l+13*r,P.head[1],P.head[2]-7*tw*s];P.legR={...P.legR,p:[P.legR.p[0]-.03*r,P.legR.p[1],P.legR.p[2]-.16*r]};};
   jolt(Hs,ls,rs,1);jolt(He0,le,re,-1);
   const SWs=mm(F,k.f(k.s));`],
["dur:.05,n:c.big?700:360,","dur:.05,n:c.big?1300:750,"],["v:[2,c.big?16:11],life:[.12,.55],c:[34,19,9],r:.005","v:[2,c.big?19:14],life:[.12,.65],c:[38,22,10],r:.006"],
[" const kick=(CT,t)=>",` // light left in the air by a fast blade
 const trail=(D,t,E=1)=>{const o=[],n=9,dt=.011;const Q=[];for(let i=0;i<=n;i++)Q.push(D(t-i*dt));for(const [get,c] of[[d=>d.SW,[2.2,6.4,12]],[d=>d.E.SA,[13,4.4,1.1]],[d=>d.E.SB,[13,4.4,1.1]]])for(let i=0;i<n;i++)for(const x of[.72,.95,1.18]){const a=xp(get(Q[i]),[x,0,0]),b=xp(get(Q[i+1]),[x,0,0]);const v=len(sub(a,b))/dt;const k=clamp((v-6)/12)*(1-i/n)**1.6*(x>1?1:.45)*E;if(k>.03)o.push({beam:[a,b,.022*(1-.6*i/n)*(x>1?1.3:1),mul(c,k)]});}return o;};
 const kick=(CT,t)=>`],
["...eliteEx(d.E,{eye:1.3})],lights:[swordLight(d.SW,.5),bladeLight(d.E.SA,.35),bladeLight(d.E.SB,.35),...flash(C33","...eliteEx(d.E,{eye:1.3}),...trail(s.D,t)],lights:[swordLight(d.SW,.5),bladeLight(d.E.SA,.35),bladeLight(d.E.SB,.35),...flash(C33"],
["...eliteEx(d.E,{eye:1.3})],lights:[swordLight(d.SW,.5),bladeLight(d.E.SA,.35),bladeLight(d.E.SB,.35),...flash(s.CT","...eliteEx(d.E,{eye:1.3}),...trail(s.D,t)],lights:[swordLight(d.SW,.5),bladeLight(d.E.SA,.35),bladeLight(d.E.SB,.35),...flash(s.CT"],
["...eliteEx(d.E,{eye:1.3})],lights:[swordLight(d.SW,.5),bladeLight(d.E.SA,.35),bladeLight(d.E.SB,.35),...flash(C38","...eliteEx(d.E,{eye:1.3}),...trail(s.D,t)],lights:[swordLight(d.SW,.5),bladeLight(d.E.SA,.35),bladeLight(d.E.SB,.35),...flash(C38"],
["const A=mm(G,swordAt(add(lo,[-.32-.4*st,.25*st,-.1]),norm([.3-.9*st,-.45+.5*st,.8]),[0,1,0])),B=mm(G,swordAt(add(lo,[.32+.4*st,.25*st,-.1]),norm([-.3+.9*st,-.45+.5*st,.8]),[0,1,0]));","/* the lock breaks: both blades fall past the soldier and bite the deck on the far side */const A=mm(G,swordAt(add(lo,[-.32-.4*st-.10*f,.25*st,-.1]),norm(vlerp(vlerp([.3,-.45,.8],[-.55,-.72,.34],f),[-.6,.05,.8],st)),[0,1,0])),B=mm(G,swordAt(add(lo,[.32+.4*st-.40*f*(1-st),.25*st,-.1]),norm(vlerp(vlerp([-.3,-.45,.8],[-.34,-.80,.42],f),[.6,.05,.8],st)),[0,1,0]));"],
["...sword(L.SW,{e:1.3+.4*n1(t*29),SH})","...sword(L.SW,{e:1.3+.4*n1(t*29)+2.6*ss(82.7,83.68,t)*(1+.5*n1(t*47)),SH})"],
["return{eliteEx,bladeLight,armed,duel,contact,flash,kick}; }","return{eliteEx,bladeLight,armed,duel,contact,flash,kick,trail}; }"],
[".map(([n,a,b,k])=>({name:n,a,b,k}));",".map(([n,a,b,k])=>({name:n,a,b,k:HOLD[n]?k.flatMap(([f,x],i)=>i&&i<k.length-1&&f+.13<k[i+1][0]?[[f,x],[f+.055,x+.012]]:[[f,x]]):k}));"],
["export const EDIT3=","// a blow holds for a breath: the picture stops for a frame or two on contact\nconst HOLD={'33_blows':1,'36_cable':1,'36_high':1};\nexport const EDIT3="]]);
