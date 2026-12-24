import {mm,mul3,T,Tv,RX,RY,RZ,S,xp,xv,org,inv,add,sub,mul,mad,norm,len,cross,dot,clamp,lerp,aimY,basis} from './m.mjs';
const MX=S(-1,1,1);
// two-bone IK; returns [upperMat,lowerMat] with -y along bone; pole = world direction the knee/elbow points
export function ik2(a,target,l1,l2,pole){let d=sub(target,a);let L=len(d);const mx=(l1+l2)*.9995;if(L>mx){d=mul(d,mx/L);L=mx;target=add(a,d);}const u=mul(d,1/L);const ca=clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1),sa=Math.sqrt(1-ca*ca);let p=sub(pole,mul(u,dot(pole,u)));p=norm(p);const k=add(a,add(mul(u,l1*ca),mul(p,l1*sa)));const f=(o,t)=>{const y=norm(sub(o,t));let z=sub(p,mul(y,dot(p,y)));if(len(z)<1e-4)z=p;z=norm(z);const x=cross(y,z);return basis(x,y,z,o);};return[f(a,k),f(k,target),k,target];}
export const euler=r=>mul3(RY(r[1]),RX(r[0]),RZ(r[2]));
export function robotInst(p){ const out=[]; const put=(part,M,cus,mir)=>out.push({part,M:mir?mm(M,MX):M,cus:cus||[0,0,0,0]});
 const root=p.root; const pel=mul3(root,Tv(p.pel),euler(p.pelR||[0,0,0])); put('pelvis',pel); const sp=p.spine||[0,0,0]; let c=pel; const st=mul(sp,.25); c=mul3(c,T(0,.75,0),euler(st)); put('abd',mm(c,T(0,.18,0))); c=mul3(c,T(0,.58,0),euler(st)); put('abd',mul3(c,T(0,.18,0),S(.97))); c=mul3(c,T(0,.58,0),euler(st)); put('abd',mul3(c,T(0,.18,0),S(1.02))); c=mul3(c,T(0,.12,0),euler(st)); const ch=c; const burn=p.burn||0;
 put('chest',ch,[0,burn,0,0]); put('rails',ch); put('cables',ch);
 const heat=p.core??.6,open=p.open||0; put('core',mul3(ch,T(0,2.4,.42),RX(90)),[heat,0,0,0]); for(let i=0;i<8;i++){const a=i*45+22.5+open*14; put('petal',mul3(ch,T(0,2.4,1.20+open*.12),RZ(a),T(0,1.02,0),RX(180-0),T(0,0,0),RX(open*118),S(1.0)));}
 for(const s of[-1,1])for(let k=0;k<2;k++)put('stack',mul3(ch,T(s*(.75+k*.85),3.55-k*.25,-1.15-.08*k),RX(-18),RZ(-s*(6+k*8)),S(1,1.15-k*.2,1)));
 for(const s of[-1,1])for(let k=0;k<3;k++)put('petal',mul3(ch,T(s*(1.05+k*.55),4.12-k*.16,-.45),RX(-78+58*(p.vent??.25)),S(.52,.62,.8)));
 const hd=mul3(ch,T(0,4.35,.75),euler(p.head||[0,0,0]),T(0,.62,.15)); put('head',hd,[0,burn,0,0]); put('eyes',mul3(hd,T(0,.0,.02),S(1.05)),[p.eye??1,0,0,0]);
 const J={chest:ch,head:hd,pelvis:pel,core:xp(ch,[0,2.4,1.0]),coreDir:xv(ch,[0,0,1]),eye:xp(hd,[0,0,1.0])};
 for(const side of['L','R']){const s=side==='L'?1:-1,A=p['arm'+side]; if(!A)continue; const sh=mm(ch,T(s*3.28,3.75,-.15));
  let U,F; if(A.ik){const r=ik2(org(sh),A.ik,3.5,3.75,A.pole||[s*.6,-.2,-1]);U=r[0];F=r[1];}else{U=mul3(sh,RY(s*(A.sh[1]||0)),RX(A.sh[0]||0),RZ(s*(A.sh[2]||0)));F=mul3(U,T(0,-3.5,0),RX(-(A.el||0)),RY(s*(A.tw||0)));}
  const pr=A.paul||[0,0]; if(!(p.dmg&&side==='L'))put('paul',mul3(sh,T(s*.15,.35,0),RZ(s*(8+pr[0])),RX(pr[1]*.5)),0,s<0);else{put('core',mul3(sh,T(s*.55,.45,.1),RZ(-s*62),S(.62,.9,.62)),[.55+.35*Math.min(3,p.dmg)+.12*Math.sin((globalThis.filmT||0)*23),0,0,0]);for(let k=0;k<4;k++)put('petal',mul3(sh,T(s*(.25+.12*k),.55-.1*k,-.75+.5*k),RY(s*(40+37*k)),RX(-58-31*k),RZ(17*k*(k%2?1:-1)),S(.42+.09*(k%3))),[0,.8,0,0]);} J['shoulder'+side]=org(sh);J['U'+side]=U;J['F'+side]=F;J['elbow'+side]=org(F);
  if(!A.cut||A.cut==='fore')put('uarm',U,0,s<0); if(!A.cut)forearm(put,F,side,A,J); 
  if(!A.cut){piston(put,xp(U,[s*-.0,-1.0,-.70]),xp(F,[0,-.9,-.72]));}
 }
 for(const side of['L','R']){const s=side==='L'?1:-1,L=p['leg'+side];const hip=xp(pel,[s*1.72,-.35,0]);const fm=mul3(L.world?I0(L.p):mm(root,Tv(L.p)),euler(L.r||[0,0,0]));const ank=xp(fm,[0,.80,0]);const kn=L.pole?L.pole:xv(root,[s*.22,.1,1]);const r=ik2(hip,ank,4,3.9,kn);put('thigh',r[0],0,s<0);put('shin',r[1],0,s<0);put('foot',mm(fm,T(0,.80,0)),0,s<0);J['knee'+side]=r[2];J['foot'+side]=org(fm);
  for(const q of[-1,1])piston(put,xp(r[0],[q*.42,-1.1,-.95]),xp(r[1],[q*.42,-1.0,-1.0]),.9);piston(put,xp(pel,[s*.9,-.2,.75]),xp(r[0],[s*-.2,-1.5,1.0]),.8);}
 loose(put,p,ch,pel,J);
 if(p.leak){const K={chest:1,abd:.95,pelvis:.8,head:.9,uarm:.75,shoulder:.9,farm:.6,palm:.35,thigh:.55,shin:.35,foot:.15,petal:.0,cleaver:0};for(const q of out)if(q.part!=='core'){const k=K[q.part]??(q.part==='cleaver'?0:.6);q.cus=[q.cus[0],q.cus[1],Math.max(0,Math.min(1,p.leak*(.55+.6*k)-(1-k)*.45)),0];}}
 return{list:out,J}; }
const I0=p=>T(p[0],p[1],p[2]);
export function forearm(put,F,side,A,J){const s=side==='L'?1:-1; put('farm',F,0,s<0); if(side==='R'&&!A.hand){let W=mul3(F,T(0,-3.55,0),RX(A.blade||0));if(A.tip){const o=org(W);W=aimY(o,sub(o,A.tip),A.edge||[0,-1,0]);}put('cleaver',W,[A.heat??.9,0,0,0],s<0);J.blade=W;J.tip=xp(W,[0,-6.2,.6]);J.mid=xp(W,[0,-3.6,1.0]);}else{const w=A.wr||[0,0,0];const W=mul3(F,T(0,-4.0,0),RX(w[0]),RZ(s*w[1]),RY(s*(w[2]||0)));put('palm',W,0,s<0);J['palm'+side]=xp(W,[0,-1.2,.35]);J['W'+side]=W;const c=A.curl||[20,20,20,20,20];for(let i=0;i<5;i++){const th=i===4;let f=th?mul3(W,T(s*-.60,-.42,.20),RZ(s*-30),RY(s*-40)):mul3(W,T(s*(-.51+i*.34),-1.18,0),RZ(s*(-5+i*3.4)*1.2));const k=c[i];f=mm(f,RX(-k*.8));put('fing',f);f=mul3(f,T(0,-.74,0),RX(-k));put('fing',mm(f,S(.92)));f=mul3(f,T(0,-.68,0),RX(-k*.7));put('claw',mm(f,S(1.05)));}}}
// loose things on a big machine: torn hoses that always hang straight down and swing late, hip plates that rattle on their pins
function loose(put,p,ch,pel,J){ const t=globalThis.filmT||0,sd=p.seed||(((Math.round(p.root[3]*7+p.root[11]*3)%17)+17)%17); if(p.titan)return; const sy=Math.hypot(p.root[1],p.root[5],p.root[9])||1;
 const co=org(ch);/* a hose leaves its socket outward, then its own weight bends it over; the free end swings late and wide */const hose=(a,L,ph,r=.30,n=11)=>{let q=a;const o0=norm([a[0]-co[0],0,a[2]-co[2]+1e-4]);L*=1.25;for(let k=0;k<n;k++){const g=(k+1)/n,w=1.9+.23*((ph*3)%5),o=1.5*Math.exp(-g*4.6)-.34*g*g;const d=norm([o0[0]*o+(.06+.50*g*g)*Math.sin(t*w+ph-g*2.4)+.10*g*Math.sin(t*5.3+ph*2-g*3),.25*Math.exp(-g*9)-1,o0[2]*o+(.05+.42*g*g)*Math.sin(t*w*.83+ph*1.7-g*2.1)]);const l=L*sy/n,rr=r*(.86+.14*(k%2));put('pistB',mm(aimY(q,d,[0,0,1]),S(rr*sy,l*1.25/1.6,rr*sy)));q=add(q,mul(d,l));}};
 hose(xp(ch,[1.55,.55,1.45]),2.6,sd+1,1.0);hose(xp(ch,[-1.15,.45,1.5]),1.7,sd+2.2,.75);hose(xp(ch,[-2.0,.8,-1.5]),3.4,sd+3.1,1.05);hose(xp(pel,[1.2,-.55,-1.15]),1.9,sd+4.4,.8);
 if(J.FL)hose(xp(J.FL,[-.4,-.9,-1.0]),2.2,sd+5.2,.85);if(J.FR)hose(xp(J.FR,[.4,-1.1,-1.0]),1.8,sd+6.7,.75);
 for(const s of[-1,1])for(const z of[.95,-.95]){const a=9*Math.sin(t*6.1+s+sd+z)*Math.exp(-2*((t*.9+s*.2+sd*.13)%1))+4*Math.sin(t*2.3+sd+s);put('petal',mul3(pel,T(s*1.05,-.25,z),RY(z>0?0:180),RX(-168+a),S(.62,.80,.8)));}
 // torn skin plates that still hang from one bolt: they slap with every step
 const slap=(M,x,y,z,ry,k,sz)=>{const u=((t*.9+k*.37+sd*.13)%1+1)%1,a=26*Math.exp(-3.2*u)*Math.abs(Math.cos(u*15))+5*Math.sin(t*2.1+k);put('petal',mul3(M,T(x,y,z),RY(ry),RX(-160+a),RZ(14*Math.sin(k*5+1)+.4*a),S(sz)));};
 slap(ch,1.7,.2,1.25,25,1,.55);slap(ch,-1.8,-.2,1.0,-40,2,.48);if(J.FL)slap(J.FL,.55,-1.6,.5,60,3,.42);if(J.FR&&!p.stump)slap(J.FR,-.55,-1.2,.5,-60,4,.42);
}
function piston(put,a,b,r=1){const d=sub(b,a),L=len(d);const A=aimY(a,d,[0,0,1]),Bm=aimY(b,mul(d,-1),[0,0,1]);const body=Math.min(L*.62,1.9)/1.6;put('pistA',mm(A,S(r,body,r)));put('pistB',mm(Bm,S(r,(L*.75)/1.6,r)));}
