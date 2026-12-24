// hover-bike: 2.7 m, two ducted lift rings, exposed frame, scavenged army plate. +z forward, origin under the seat at ride height 0
import {mesh,box,cbox,sph,ell,cap,cylX,cylY,cylZ,smin,smax,cmin,cmax,rot,detail,cl} from './sdf.mjs'; import {R} from './robot.mjs'; import {mm,mul3,T,RX,RY,RZ,S} from './m.mjs';
const {min,max,abs,hypot,sin,cos}=Math; const TAU=6.28318;
const polar=(x,y,n)=>{const a=Math.atan2(y,x),k=TAU/n,b=((a%k)+k)%k-k/2,r=hypot(x,y);return[r*cos(b),r*sin(b)];};
export const BM={PNT:0,ACC:1,FRM:2,STL:3,GLO:4,LEA:5,DRK:6,BLU:7};
export function bikeParts(){ const P={};
 P.main=mesh((x,y,z)=>{const ax=abs(x); // tank and cowl
   let d=cbox(x,y-.10,z-.30,.17,.15,.48,.07);d=cmax(d,ax*.8+y*.6-.235,.04);d=cmax(d,z*.6+y*.8-.60,.05);d=detail(d,x,y-.1,z-.3,.17,.15,.48,.26,.008,121,.004);
   let no=cbox(x,y-.03,z-.98,.15,.11,.36,.05);no=cmax(no,z*.72+y*.69-.93,.03);no=cmax(no,ax*.86+z*.5-.72,.03);no=detail(no,x,y,z,.15,.11,.36,.2,.007,122,.004);d=smin(d,no,.05);
   const [a,b]=rot(z-.80,y-.205,2.45);let sc=max(abs(b)-.006,abs(a-.11)-.125,ax-.125+max(0,a-.10)*.45);d=min(d,sc);
   // seat and tail
   let st=ell(x,y-.055,z+.28,.135,.060,.36);st=smax(st,-(y-.0),.03);d=min(d,st);let tl=cbox(x,y-.05,z+.80,.11,.055,.30,.03);tl=cmax(tl,-z*.5+y*.86-.56,.03);tl=detail(tl,x,y,z,.11,.055,.3,.16,.006,123,.004);d=min(d,tl);
   // engine block and frame rails
   let en=cbox(x,y+.17,z-.12,.15,.13,.34,.03);en=detail(en,x,y+.17,z,.15,.13,.34,.17,.013,124,.005);for(let i=0;i<5;i++)en=min(en,cbox(ax-.165,y+.15,z-.0-i*.07,.035,.09,.012,.004));d=min(d,en);
   for(const s of[.115]){d=min(d,cap(ax,y,z,[s,-.02,1.05],[s,-.25,.30],.020));d=min(d,cap(ax,y,z,[s,-.25,.30],[s,-.27,-.45],.020));d=min(d,cap(ax,y,z,[s,-.27,-.45],[s,.02,-.95],.018));}
   for(let i=0;i<3;i++)d=min(d,cap(ax,y,z,[.16,-.12-i*.045,-.05],[.20,-.16-i*.045,-.62],.017));
   // bars and grips, foot pegs, lamp
   d=min(d,cap(ax,y,z,[.05,.20,.66],[.30,.27,.54],.013));d=min(d,cap(ax,y,z,[.29,.27,.545],[.41,.25,.50],.018));d=min(d,cap(ax,y,z,[.12,-.24,-.18],[.30,-.24,-.18],.014));d=min(d,cylZ(ax-.075,y-.035,z-1.30,.050,.05,.01));
   return d;},[-.5,-.42,-1.2],[.5,.55,1.5],.0085,{key:'b_main',mat:(x,y,z,nx,ny,nz)=>{const ax=abs(x);if(hypot(ax-.075,y-.035)<.042&&z>1.33)return BM.BLU;if(ax>.27&&y>.2&&z<.60)return BM.LEA;if(z<.10&&z>-.66&&y>.02&&y<.13&&ax<.15)return BM.LEA;if(y<-.03&&z<.62)return ax>.16&&y>-.27&&z<-.02&&y<-.10?BM.STL:BM.FRM;if(ax<.035&&y>.1&&z>-.1)return BM.ACC;if(y>.24&&z>.7)return BM.DRK;return BM.PNT;}});
 // ducted ring, axis y, radius .40
 P.ring=mesh((x,y,z)=>{const r=hypot(x,z);let d=max(abs(r-.40)-.055,abs(y)-.105);d=cmax(d,abs(r-.40)*.7+abs(y)*.72-.092,.02);d=detail(d,x,y,z,.42,.12,.42,.17,.007,131,.004);d=min(d,cylY(x,y,z,.085,.075,.02));const [p,q]=polar(x,z,3);d=min(d,max(abs(q)-.012,abs(y-.03)-.025,p-.38));d=min(d,max(abs(y+.075)-.006,abs(((r%.055)+.055)%.055-.0275)-.006,r-.36));return d;},[-.55,-.18,-.55],[.55,.18,.55],.0075,{key:'b_ring',mat:(x,y,z)=>{const r=hypot(x,z);if(y<-.055&&r<.36)return BM.BLU;if(r<.1)return BM.STL;if(r<.352)return BM.FRM;return y>.075?BM.ACC:BM.PNT;}});
 P.fan=mesh((x,y,z)=>{const [p,q]=polar(x,z,7);return max(abs(q+y*.9)-.006,p-.335,.06-p,abs(y)-.035);},[-.4,-.1,-.4],[.4,.1,.4],.0075,{key:'b_fan',mat:()=>BM.STL});
 P.arm=mesh((x,y,z)=>{let d=cbox(x,y,z-.25,.035,.045,.27,.015);d=detail(d,x,y,z-.25,.035,.045,.27,.12,.005,133,.003);d=min(d,cylX(x,y,z,.055,.06,.01));return d;},[-.12,-.12,-.15],[.12,.12,.6],.007,{key:'b_arm',mat:(x,y,z)=>hypot(y,z)<.06?BM.STL:BM.FRM});
 return P; }
// p:{M, front tilt deg, rear tilt deg, spin deg, thr}
export function bikeInst(p){const out=[];const put=(part,M,cus)=>out.push({part,M,cus:cus||[0,p.burn||0,0,0]});const g=[p.thr??1,p.burn||0,0,0];put('main',p.M,g);
 const f=mul3(p.M,T(0,-.10,1.62),RX(p.front||0));put('ring',f,g);put('fan',mul3(f,T(0,.02,0),RY(p.spin||0)));for(const s of[-1,1])put('arm',mul3(p.M,T(s*.13,-.06,1.02),RY(s*0),S(1,1,.75)));
 for(const s of[-1,1]){const r=mul3(p.M,T(s*.44,-.12,-1.02),RX(p.rear||0),S(.92));put('ring',r,g);put('fan',mul3(r,T(0,.02,0),RY(-(p.spin||0))));}put('arm',mul3(p.M,T(-.27,-.1,-.98),RY(90)));
 return{list:out,J:{seat:mul3(p.M,T(0,.10,-.25)),gripL:mul3(p.M,T(.36,.26,.52)),gripR:mul3(p.M,T(-.36,.26,.52)),pegL:mul3(p.M,T(.25,-.24,-.18)),pegR:mul3(p.M,T(-.25,-.24,-.18)),front:f}};}
export const bikeMats=[
 {type:1,base:[.105,.125,.135],base2:[.075,.090,.100],rough:.34,metal:.1,scale:4,dirt:.45,wear:.55,bump:.5},{type:1,base:[.42,.045,.030],base2:[.28,.03,.02],rough:.40,metal:0,scale:4,dirt:.4,wear:.55,bump:.4},
 {type:2,base:[.12,.12,.125],base2:[.06,.06,.065],rough:.42,metal:.9,scale:4,dirt:.7,bump:.8},{type:2,base:[.50,.49,.47],base2:[.32,.31,.30],rough:.26,metal:1,scale:5,dirt:.4,bump:.5},
 {type:8,emis:[14,5,1.4],p:[0,0,0]},{type:6,base:[.075,.045,.028],base2:[.045,.028,.018],scale:4,bump:.7},{type:0,base:[.015,.016,.018],rough:.12,spec:.06},{type:8,emis:[6,20,38],p:[.35,9,7],scale:1}];
