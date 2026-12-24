// sets for part 5: the titan's armour seen as a cliff, and the hall inside it
import {B} from './geo.mjs'; import {rng,T,RX,RY,RZ,mul3} from './m.mjs'; import {C} from './city.mjs';
export const Z5=4200, Z6=5400;
export function setsPart5(){ const P={}; const r=rng(505),q5=rng(5055);
 // cliff: 120 m wide, 110 m tall, surface near z=0, outside is toward -z
 { const b=new B(); for(let ix=-9;ix<9;ix++)for(let iy=0;iy<16;iy++){ const w=6.6,h=6.9,x=(ix+.5)*w+(iy%2?1.6:0),y=(iy+.5)*h,d=r()<.22?1.5+r()*1.4:r()*.8; const m=r()<.16?C.RUST:r()<.5?C.MTL:C.STL;
    b.box([x,y,3-d/2],[w/2-.10,h/2-.10,3+d/2],.30,m); if(r()<.65)b.box([x,y+h*.18,-d-.12],[w*.36,h*.16,.16],.06,C.DRK); if(r()<.5)for(let k=0;k<5;k++)b.box([x-w*.30+k*w*.15,y-h*.25,-d-.10],[.18,h*.14,.18],.04,C.STL);
    if(r()<.28)b.lathe([[0,0],[.9,0],[.9,.35],[.6,.5],[0,.5]],14,C.MTL,mul3(T(x+(r()-.5)*3,y+(r()-.5)*3,-d),RX(-90))); if(r()<.20)b.box([x+(r()-.5)*4,y+(r()-.5)*4,-d-.08],[.9,.07,.06],0,r()<.6?C.AMB:C.WARM);
    if(r()<.3){const x0=x+(r()-.5)*4;b.tube([[x0,y-h*.5,-d-.25],[x0+(r()-.5),y,-d-.5],[x0+(r()-.5)*2,y+h*.5,-d-.25]],.10+r()*.14,7,r()<.5?C.RUST:C.DRK);} for(let k=0;k<4;k++)b.box([x+(k&1?1:-1)*(w/2-.5),y+(k&2?1:-1)*(h/2-.5),-d-.05],[.13,.13,.08],.03,C.STL);
    { // details at human size, so the wall reads as something a person could climb: rivets, seams, ladders, hatches, grilles, thin pipes
     const f=-d,X0=x-w/2,Y0=y-h/2; for(let k=0;k<13;k++){const u=X0+.42+k*(w-.84)/12;for(const e of[-1,1])b.box([u,y+e*(h/2-.27),f-.015],[.042,.042,.030],0,C.STL);} for(let k=1;k<13;k++){const v=Y0+.42+k*(h-.84)/13;for(const e of[-1,1])b.box([x+e*(w/2-.27),v,f-.015],[.042,.042,.030],0,C.STL);}
     for(let k=0;k<3;k++){const vert=q5()<.5,L=.8+q5()*2.2,u=x+(q5()-.5)*(w-1.6),v=y+(q5()-.5)*(h-1.6);b.box([u,v,f-.002],vert?[.022,L*.5,.008]:[L*.5,.022,.008],0,C.DRK);}
     if(q5()<.45){const u=x+(q5()-.5)*(w-2),v=y+(q5()-.5)*(h-2.4),s2=.38+q5()*.2;b.box([u,v,f-.01],[s2+.06,s2*1.3+.06,.02],0,C.DRK);b.box([u,v,f-.04],[s2,s2*1.3,.035],.02,q5()<.3?C.RUST:C.STL);b.box([u+s2*.6,v,f-.10],[.022,.13,.03],.008,C.DRK);for(const e of[-1,1])b.box([u-s2,v+e*s2*.8,f-.07],[.05,.08,.03],.01,C.DRK);}
     if(q5()<.45){const u=x+(q5()-.5)*(w-2.4),v=y+(q5()-.5)*(h-2);b.box([u,v,f-.004],[.72,.42,.012],0,C.DRK);for(let k=0;k<9;k++)b.box([u,v-.36+k*.09,f-.035],[.68,.020,.035],0,C.MTL,mul3(T(u,v-.36+k*.09,f-.035),RX(28),T(-u,-(v-.36+k*.09),-(f-.035))));}
     if(q5()<.26){const u=X0+.75+q5()*(w-1.5);for(const e of[-1,1])b.box([u+e*.22,y,f-.20],[.022,h/2+.05,.022],0,C.STL);for(let k=0;k<20;k++)b.box([u,Y0+.18+k*h/20,f-.20],[.22,.015,.015],0,C.STL);for(let k=0;k<4;k++)for(const e of[-1,1])b.box([u+e*.22,Y0+.8+k*1.75,f-.10],[.018,.018,.10],0,C.STL);}
     if(q5()<.5){const u=X0+.6+q5()*(w-1.2),n=2+(q5()*3|0);for(let k=0;k<n;k++)b.tube([[u+k*.13,Y0-.05,f-.10],[u+k*.13,Y0+h*.4,f-.10],[u+k*.13+.0,Y0+h+.05,f-.10]],.042,6,k%2?C.RUST:C.STL);for(let k=0;k<4;k++)b.box([u+(n-1)*.065,Y0+.9+k*1.65,f-.09],[n*.065+.05,.045,.085],.01,C.DRK);}
    } }
   for(const x of[-41,-14,17,44])b.box([x,55,-1.8],[1.4,55,1.6],.35,C.MTL); P.x_cliff=b.done(); }
 // the running cable: three braided pipes with clamps, from (-22,3) up to (22,34), 3 m off the plates
 { const b=new B();const A=[-24,2,-3.4],Q=[26,38,-3.4],n=60;for(let k=0;k<3;k++){const p=[];for(let i=0;i<=n;i++){const u=i/n,a=u*30+k*2.094;p.push([A[0]+(Q[0]-A[0])*u,A[1]+(Q[1]-A[1])*u+.26*Math.sin(a),A[2]+.42*Math.cos(a)]);}b.tube(p,.34,9,k?C.DRK:C.RUST);}for(let i=1;i<12;i++){const u=i/12;const c=[A[0]+(Q[0]-A[0])*u,A[1]+(Q[1]-A[1])*u,A[2]];b.box([0,0,0],[.32,.95,1.0],.10,C.STL,mul3(T(...c),RZ(35.75)));b.box([c[0],c[1]-.2,c[2]+1.9],[.3,.3,1.6],.06,C.STL);}P.x_cable=b.done(); }
 // a hatch plate, 16 x 12 x 3
 { const b=new B();b.box([0,0,0],[8,6,1.5],.4,C.MTL);for(const s of[-1,1]){b.box([0,0,s*1.6],[7.1,5.1,.16],.08,C.DRK);for(let k=0;k<7;k++)b.box([-6+k*2,0,s*1.85],[.32,4.6,.22],.08,C.STL);b.box([0,5.4,s*1.8],[6.5,.12,.07],0,C.AMB);}for(let k=0;k<9;k++)b.box([8.15,-5+k*1.25,0],[.35,.36,1.1],.08,C.STL);P.x_plate=b.done(); }
 // hall: ribbed shell 34 m radius, 120 m tall
 { const b=new B(),R=34;const N=36;for(let i=0;i<N;i++){const a=i/N*360;const X=mul3(RY(a),T(0,0,R));for(let y=-30;y<90;y+=10){b.box([0,y+5,1.0+r()*.8],[2.85,4.85,1.0],.25,r()<.25?C.RUST:r()<.6?C.STL:C.MTL,X);if(r()<.5)b.box([(r()-.5)*2,y+5+(r()-.5)*4,-.15],[1.6,.9,.25],.08,C.DRK,X);if(r()<.30)b.box([(r()-.5)*2,y+3+r()*4,-.22],[.55,.06,.06],0,C.AMB,X);}b.box([2.9,30,-.7],[.36,60,1.5],.12,C.STL,X);if(i%3===0)b.tube([[-.8,-30,-.9],[-.8,90,-.9]],.42,8,C.RUST,X);}
   for(let k=0;k<7;k++)b.lathe([[R-.2,-22+k*17],[R-3.4,-22+k*17],[R-3.4,-20.8+k*17],[R-.2,-20.2+k*17]],72,C.STL); P.x_shell=b.done(); }
 // one turning ring: toothed, 1 m radius units scaled in the shot. inner 1.0, outer 1.18
 { const b=new B();b.lathe([[1.0,-.035],[1.16,-.035],[1.18,-.015],[1.18,.015],[1.16,.035],[1.0,.035],[.99,0],[1.0,-.035]],96,C.MTL);for(let i=0;i<48;i++)b.box([1.20,0,0],[.022,.022,.020],.004,C.STL,RY(i*7.5));for(let i=0;i<12;i++){b.box([1.08,.040,0],[.055,.010,.075],.004,C.DRK,RY(i*30));b.box([1.0,.036,0],[.006,.004,.10],0,C.AMB,RY(i*30+15));}P.x_ring=b.done(); }
 // bridge to the core: 28 m, runs along z from -28 to 0, deck top at y=0
 { const b=new B();for(let k=0;k<14;k++)b.box([0,-.25,-27+k*2],[1.75,.25,.96],.06,k%4===1?C.RUST:C.MTL);for(const s of[-1,1]){b.box([s*1.9,-.5,-14],[.18,.55,14],.05,C.STL);b.box([s*1.62,.03,-14],[.05,.02,14],0,C.AMB);for(let k=0;k<7;k++)b.tube([[s*1.9,-.6,-26+k*4],[s*1.1,-3.2,-24+k*4],[0,-4.2,-22+k*4]],.14,7,C.STL);}b.tube([[0,-4.2,-28],[0,-4.2,0]],.30,9,C.RUST);P.x_bridge=b.done(); }
 // cradle for the star: four claws and a collar
 { const b=new B();b.lathe([[0,-5],[2.0,-5],[2.6,-3.4],[2.2,-2.9],[0,-2.9]],28,C.MTL);b.lathe([[0,9],[2.0,9],[2.6,7.4],[2.2,6.9],[0,6.9]],28,C.MTL);for(const an of[-40,0,40,75]){const X=RY(an);b.tube([[2.2,-3.2,0],[3.6,-1.2,0],[3.9,1.9,0],[3.6,5.2,0],[2.2,7.2,0]],.24,8,C.STL,X);b.box([3.95,1.9,0],[.30,1.1,.34],.08,C.DRK,X);}b.tube([[0,-40,0],[0,-5,0]],1.5,18,C.STL);b.tube([[0,9,0],[0,80,0]],1.5,18,C.STL);P.x_cradle=b.done(); }
 return P; }
