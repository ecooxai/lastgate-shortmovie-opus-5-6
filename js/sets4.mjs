// sets for part 4: the city wall with a forty metre gap, the plain in front of it, a run of fallen plating
import {B} from './geo.mjs'; import {rng,T,RX,RY,RZ,mul3,xp,norm,sub,cross,fbm3} from './m.mjs'; import {C} from './city.mjs';
export const WH=48; export const Z4=2600;
// one block of broken concrete: a box with fractured corners and rough faces. torn=1: the -x end is a jagged break
export function chunk(b,c,h,m,X,seed,o={}){const r=rng(seed*7919+13),cell=o.cell||Math.max(.16,Math.min(h[0],h[1],h[2])*.34),cuts=[];const hs=Math.min(h[0],h[1],h[2]);
 for(let i=0;i<(o.cuts??8);i++){const n=[r()<.5?-1:1,r()<.5?-1:1,r()<.5?-1:1].map(q=>q*(.35+r()));if(r()<.55)n[(r()*3)|0]*=.12;const l=Math.hypot(...n);n.forEach((q,k)=>n[k]=q/l);const sup=Math.abs(n[0])*h[0]+Math.abs(n[1])*h[1]+Math.abs(n[2])*h[2];cuts.push([n,sup-hs*(o.k||1)*(.12+.62*r()*r())]);}
 if(o.torn)for(let i=0;i<5;i++){const n=norm([-1,(r()-.5)*1.3,(r()-.5)*1.5]);const q=[-h[0],(r()-.5)*1.4*h[1],(r()-.5)*1.6*h[2]];cuts.push([n,n[0]*q[0]+n[1]*q[1]+n[2]*q[2]-r()*.5]);}
 const D=q=>{let p=q.slice();for(let it=0;it<2;it++)for(const[n,d]of cuts){const e=p[0]*n[0]+p[1]*n[1]+p[2]*n[2]-d;if(e>0){p[0]-=n[0]*e;p[1]-=n[1]*e;p[2]-=n[2]*e;}}
  const moved=Math.min(1,Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])/(.12*hs));const S=1/hs,w=hs*(.025+.075*moved);const k=seed*3.7;for(let a=0;a<3;a++)p[a]+=w*fbm3(q[0]*1.7*S+k+a*7,q[1]*1.7*S,q[2]*1.7*S,4)*1.2;return[p,moved];};
 const V=new Map(),T3=[];const at=q=>{const k=q.map(v=>Math.round(v*1e4)).join();let i=V.get(k);if(!i){const[p,mv]=D(q);const e=[0,1,2].filter(a=>Math.abs(q[a])>h[a]-1e-5).length;V.set(k,i={p,a:mv>.15?0:e>1?.7:0,n:[]});}return i;};
 for(let ax=0;ax<3;ax++)for(const sg of[-1,1]){const u=(ax+1)%3,v=(ax+2)%3,nu=Math.min(60,Math.max(3,Math.round(2*h[u]/cell))),nv=Math.min(60,Math.max(3,Math.round(2*h[v]/cell)));const G=(i,j)=>{const q=[0,0,0];q[ax]=sg*h[ax];q[u]=(i/nu*2-1)*h[u];q[v]=(j/nv*2-1)*h[v];return at(q);};
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=G(i,j),B2=G(i+1,j),C2=G(i+1,j+1),D2=G(i,j+1);const tr=(x,y,z)=>{if(sg<0)[y,z]=[z,y];const n=cross(sub(y.p,x.p),sub(z.p,x.p));const l=Math.hypot(...n);if(l<1e-7)return;const N=n.map(q=>q/l);T3.push([x,y,z,N]);for(const w of[x,y,z])w.n.push(N);};if((i+j)&1){tr(A,B2,C2);tr(A,C2,D2);}else{tr(A,B2,D2);tr(B2,C2,D2);}}}
 for(const[x,y,z,N]of T3){const id=[x,y,z].map(w=>{const s=[0,0,0];for(const n of w.n)if(n[0]*N[0]+n[1]*N[1]+n[2]*N[2]>.86){s[0]+=n[0];s[1]+=n[1];s[2]+=n[2];}const p=[w.p[0]+c[0],w.p[1]+c[1],w.p[2]+c[2]];let n=norm(s);if(X){const o0=xp(X,[0,0,0]);const q=xp(X,n);n=norm(sub(q,o0));return b.v(xp(X,p),n,w.a,0);}return b.v(p,n,w.a,0);});b.t(...id,m);}
 return b;}
export function setsPart4(){ const P={}; const r=rng(404);
 // one stretch of wall between x0 and x1: outer face looks toward +z
 const stretch=(b,x0,x1,broken)=>{ const q=rng(x0*31+7); const n=Math.round((x1-x0)/12),w=(x1-x0)/n; for(let i=0;i<n;i++){ const x=x0+(i+.5)*w; if(broken&&i===0)continue; const h=WH-(broken&&i===1?6:0);
    b.box([x,h/2,0],[w/2-.12,h/2,6],.25,C.SLAB); for(let k=0;k<4;k++)b.box([x,5+k*11,6.3],[w/2-1.1,4.2,.45],.2,k%2?C.CON:C.CON2);
    for(const s of[-1,1]){b.box([x-w/2,h*.46,s*7.4],[1.25,h*.46,1.9],.25,C.CON);b.box([x-w/2,h*.93,s*6.9],[1.0,1.6,1.4],.2,C.CON2);} for(const y of[10.6,21.6,32.6,43])b.box([x,y,6.5],[w/2,.28,.7],.05,C.MTL);
    b.box([x,h+1.1,5.4],[w/2,1.1,.5],.08,C.CON);b.box([x,h+.6,-5.4],[w/2,.6,.3],.05,C.CON);b.box([x,h+.1,0],[w/2,.12,5.2],0,C.SLAB);
    if(i%3===1){b.lathe([[0,h],[2.6,h],[2.6,h+1.6],[1.9,h+2.4],[1.9,h+4.2],[0,h+4.6]],14,C.STL,T(x,0,1));for(const s of[-1,1])b.tube([[x+s*.8,h+3.3,2],[x+s*.8,h+4.2,10.5]],.34,8,C.DRK);} 
    // the city side: every bay different - gangways, stairs, pipes, doors, plated-over holes, a gun mount or a broken lip on top
    { const Z=-6.05,kd=Math.floor(q()*5),lv=[11,22,33].filter(()=>q()<.72); for(const y of lv){b.box([x,y,Z-1.1],[w/2-1.0,.14,1.1],.03,C.STL);for(const yy of[.55,1.1])b.tube([[x-w/2+1,y+yy,Z-2.1],[x+w/2-1,y+yy,Z-2.1]],.06,5,C.RUST);for(let k=0;k<4;k++){const px=x-w/2+1.2+k*(w-2.4)/3;b.tube([[px,y,Z-2.1],[px,y+1.1,Z-2.1]],.06,5,C.STL);b.tube([[px,y-1.9,Z],[px,y-.1,Z-1.9]],.10,5,C.RUST);}}
     if(kd<3){const y0=kd*11,s=q()<.5?1:-1;b.tube([[x-s*w*.36,y0+.2,Z-1.0],[x+s*w*.34,y0+11,Z-1.0]],.26,6,C.STL);b.tube([[x-s*w*.36,y0+1.4,Z-1.9],[x+s*w*.34,y0+12.2,Z-1.9]],.07,5,C.RUST);for(let k=0;k<16;k++){const u=k/16;b.box([x-s*w*.36+s*w*.70*u,y0+.3+11*u,Z-1.0],[.36,.06,.85],0,C.STL);}}
     for(let k=0,m=1+(q()*3|0);k<m;k++){const px=x+(q()-.5)*w*.72,rr=.16+q()*.34;b.tube([[px,0,Z-.5],[px,h*(.5+q()*.45),Z-.5]],rr,8,q()<.5?C.RUST:C.STL);b.box([px,6+q()*28,Z-.5],[rr*1.7,.5,rr*1.5],.06,C.DRK);}
     for(let k=0,m=2+(q()*4|0);k<m;k++){const a=1.0+q()*1.9,c=1.0+q()*2.4;b.box([x+(q()-.5)*(w-6),5+q()*(h-12),Z-.10],[a,c,.22+q()*.25],.06,q()<.4?C.RUST:q()<.6?C.CON2:C.MTL);}
     if(q()<.6)b.box([x+(q()-.5)*w*.4,3.1,Z-.05],[2.2,3.1,.25],.05,C.DRK); for(let k=0;k<3;k++)if(q()<.45)b.box([x+(q()-.5)*w*.7,7+q()*30,Z-.35],[.55,.12,.10],0,C.WARM);
     const tp=q(); if(tp<.34){b.box([x+(q()-.5)*3,h+2.0,-2.6],[2.0+q()*1.6,2.0,1.8],.10,q()<.5?C.CON2:C.MTL);b.tube([[x+2,h+2,-2.6],[x+2,h+7+q()*6,-2.6]],.10,5,C.STL);}else if(tp<.62)for(let k=0;k<5;k++){const s=.6+q()*1.3;b.box([0,0,0],[s,s*.5,s*.8],.10,C.SLAB,mul3(T(x+(q()-.5)*w*.8,h+s*.4,(q()-.6)*8),RY(q()*180),RZ((q()-.5)*30)));}
     if(q()<.4){const a=[x-w*.4,h-.5,Z-.4],c=[x+w*.55,h-3-q()*8,Z-.7];const p=[];for(let k=0;k<=10;k++){const u=k/10;p.push([a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u-5*u*(1-u)*(1+q()*.2),a[2]+(c[2]-a[2])*u]);}b.tube(p,.13,5,C.DRK);} }
    if(r()<.7)b.box([x+(r()-.5)*w*.5,14+r()*24,6.95],[.10,1.6,.06],0,C.WARM); if(r()<.5)b.box([x,WH*.72,-6.1],[w*.3,.5,.08],0,C.WARM);
    for(let k=0;k<3;k++)b.tube([[x+(r()-.5)*w*.8,h-2,6.6],[x+(r()-.5)*w*.8,3+r()*8,6.8]],.12+r()*.12,6,r()<.5?C.RUST:C.STL); } };
 // the torn edge: ragged courses of concrete, bent bars, a hanging slab
 { const b=new B(); stretch(b,20,80,true);
   // what still hangs on the torn end: a snapped gangway, burst pipes, plates and drooping cable, both faces
   for(const s of[-1,1]){const z=s*6.25; for(const [x,y0,y1,rr] of[[31,0,27,.42],[33.2,0,38,.24],[37,3,40,.55],[40.5,0,33,.3]]){b.tube([[x,y0,z],[x,y1-2,z],[x-1.2-rr,y1,z+s*.9]],rr,8,rr>.35?C.RUST:C.STL);for(let y=y0+4;y<y1-3;y+=7)b.box([x,y,z],[rr*1.6,.35,rr*1.4],.05,C.DRK);}
    for(const [y,x0] of[[9,27],[20,30],[31,33]]){b.box([(x0+43)/2,y,z+s*1.0],[(43-x0)/2,.14,1.1],.03,C.STL);b.tube([[43,y+1.1,z+s*2],[x0+2,y+1.1,z+s*2],[x0-1.6,y-.8,z+s*2.6]],.07,5,C.RUST);for(let x=x0+1;x<43;x+=2.6)b.tube([[x,y,z+s*2],[x,y+1.1,z+s*2]],.06,5,C.STL);}
    for(let k=0;k<11;k++)b.box([28+((k*37)%15),3+k*3.4,z-s*.25],[.9+(k%3)*.7,1.0+(k%4)*.55,.30],.06,k%3?C.MTL:C.RUST);
    for(let k=0;k<4;k++){const p=[];for(let i=0;i<=9;i++){const u=i/9;p.push([42-(12+k*2)*u,40-k*6-(9+k*2)*u*u-4*u*(1-u),z+s*(.6+.5*u)]);}b.tube(p,.11,5,C.DRK);} }
   const EDGE=[]; for(let k=0;k<16;k++){const y=1.5+k*3,e=20+Math.max(0,(k-3))*.55+r()*5+(k>12?4:0);EDGE[k]=e;const e1=44-(k>13?6*(k-13):0);if(e1-e<1)continue;const hx=(e1-e)/2;chunk(b,[e+hx,y,0],[hx,1.48,5.4+r()*.7],k%3?C.SLAB:C.CON,null,k+1,{torn:1,cell:.42,cuts:7});for(let q=0;q<6;q++){const z=(r()-.5)*10;const L=1+r()*3.4;b.tube([[e+.3,y+(r()-.5)*2,z],[e-L*.5,y+(r()-.5)*1.2,z+(r()-.5)],[e-L,y-r()*2.4,z+(r()-.5)*1.6]],.045,5,C.RUST);}}
   for(let k=0;k<5;k++)chunk(b,[18.5+r()*3-20+Math.max(...[-1,0,1].map(q=>EDGE[Math.round((16+k*6.5-1.5)/3)+q]??20))+1.6,16+k*6.5,(r()-.5)*8],[1.4+r()*1.6,.8+r(),1.2+r()*1.4],C.SLAB,null,k+40,{k:2.1,cuts:12,cell:.22}); for(let k=0;k<34;k++){const x=13+r()*18,s=.8+r()*2.6;chunk(b,[0,0,0],[s,s*.32,s*.78],k%4?C.SLAB:C.CON,mul3(T(x,s*.3+Math.max(0,(x-17))*.42*r(),(r()-.5)*24),RY(r()*180),RZ((r()-.5)*50),RX((r()-.5)*40)),k+60,{cell:s*.13,cuts:5,k:1.75});}
   P.w_seg=b.done(); }
 { const b=new B(); stretch(b,80,380,false); P.w_far=b.done(); }
 { const b=new B(); b.quad([-1300,0,-900],[-1300,0,1500],[1300,0,1500],[1300,0,-900],0); P.w_ground=b.done(); }
 // fallen outer plating across the dead giant: a rough causeway 40 m long, centred, top at y=0
 { const b=new B(); let x=-20; while(x<20){const w=2.2+r()*2.6;b.box([0,-.32,0],[w/2-.05,.30,2.9+r()*.8],.09,r()<.35?C.RUST:C.MTL,mul3(T(x+w/2,(r()-.5)*.10,(r()-.5)*.5),RY((r()-.5)*7),RZ((r()-.5)*4)));if(r()<.6)b.box([x+w/2,-1.0,(r()-.5)*3],[w*.45,.5,1.6],.12,C.STL);x+=w;} for(let k=0;k<26;k++){const s=.10+r()*.35;chunk(b,[(r()-.5)*40,.08,(r()<.5?-1:1)*(1.5+r()*1.7)],[s,s*.5,s*.8],C.SLAB,null,k+120,{cell:s*.14,cuts:14,k:1.9});} for(const z of[-3.1,3.1])b.tube([[-20,-.7,z],[20,-.7,z]],.22,8,C.STL); P.w_deck=b.done(); }
 return P; }
