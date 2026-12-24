// FIRST LIGHT: effects. local time = film time - 150. loud for nine seconds, then quieter than anything before it
import * as Y from './synth.mjs'; import {impact,debris,whoosh,servo,step,hum,clink,glass,windBed,fireBed,breath,heart,farwar,crowd} from './sfx.mjs'; import {titanVoice} from './sfx4.mjs';
const {SR,TAU,Bus,noise,biquad,svf,env,sat,rnd,metal,sub}=Y; const {sin,exp,min}=Math; const N=d=>new Float32Array(d*SR|0);
// a shard waking: two glassy tones that lean on each other
const shard=(b,t,v,f=1174,pan=0,d=2.2)=>{const a=N(d);for(let i=0;i<a.length;i++){const u=i/SR;a[i]=(sin(TAU*f*u)+.6*sin(TAU*f*1.004*u+1)+.35*sin(TAU*f*1.5*u))*min(1,u*6)*exp(-u*1.5)*(.8+.2*sin(u*17));}b.mono(a,t,v*.10,pan);};
export function sfx6(len=30.6){ const S={dry:new Bus(len),wet:new Bus(len),amb:new Bus(len)}; Y.reseed(616); const D=S.dry,A=S.amb,Q=S.wet;
 windBed(A,0,9,.6,320);farwar(A,0,3,.5);
 for(let i=0;i<9;i++){const t=.35+i*.28;metal(Q,t,.9+.07*i,{f:58+9*(i*4%7),d:2.4,k:1.3,pan:((i*5)%9)/4.5-1});impact(Q,t,.45+.05*i,{f0:3400,k:7,d:1.1,s0:90,s1:36,pan:((i*5)%9)/4.5-1});}titanVoice(Q,.7,2.2,.9,33);servo(Q,.9,2,.7,58,24);
 {const d=3.0;for(const p of[-.6,.6]){const a=noise(d);svf(a,u=>700+1500*(u/d)+500*sin(u*21+p*3),.9,'bp');env(a,u=>min(1,u*8)*min(1,(d-u)*14)*(.55+.45*u/d));D.mono(sat(a,2),3,.75,p);}}hum(D,3,3,1.1,98,0);hum(D,3,3,.9,147,.3);for(let i=0;i<34;i++)clink(D,3.1+rnd()*2.7,.32,rnd()*1.8-.9);breath(D,3.4,.6,1.1,0);breath(D,4.3,.6,1.2,1);breath(D,5.1,.7,1.3,0);glass(Q,5.3,.6,.6,0);
 impact(Q,6.05,1.4,{f0:1800,k:3,d:3,s0:70,s1:20});titanVoice(Q,6.2,2.2,1.0,30);servo(Q,6.3,2.2,.9,70,18);for(let i=0;i<6;i++)metal(Q,6.4+i*.36,1.0,{f:44+8*(i%3),d:3,k:1,pan:rnd()*1.6-.8});step(Q,8.5,2.2,0);impact(Q,8.5,1.9,{f0:2000,k:2.4,d:3.4,s0:66,s1:17,debris:1.6});debris(Q,8.55,1.4,1.0,0,1);
 // it lights up from inside, the air is pulled in, and then it goes
 {const d=1.02;for(const p of[-.7,.7]){const a=noise(d);svf(a,u=>300+4200*(u/d)**2.4,1.6,'bp');env(a,u=>(u/d)**2.2*min(1,(d-u)*40));D.mono(a,9.05,.75,p);}for(let i=0;i<9;i++)metal(Q,9.1+i*.1,.30+.06*i,{f:62+11*(i*4%7),d:.7,k:1.6,pan:rnd()*1.8-.9});}
 impact(Q,10.10,3.0,{f0:2600,k:1.7,d:4.2,s0:74,s1:14,debris:2.2});impact(D,10.10,2.2,{f0:5200,k:6,d:1.1,s0:120,s1:30});impact(Q,10.24,1.7,{f0:900,k:1.5,d:3.6,s0:52,s1:16});debris(Q,10.35,2.2,1.9,-.4,1);debris(Q,10.6,2.0,1.7,.4,1);
 {const d=1.5;for(const p of[-.8,.8]){const a=noise(d);svf(a,u=>260+1500*exp(-Math.pow((u-.42)/.22,2)),.8,'bp');env(a,u=>min(1,u*3)*min(1,(d-u)*1.4));D.mono(sat(a,2.4),10.38,.95,p);}}for(let i=0;i<26;i++)clink(A,10.9+rnd()*1.2,.12,rnd()*1.9-.95);
 // the street, under ash
 windBed(A,11.8,18.4,.24,260);fireBed(A,12,6,.10,.7);for(let k=0;k<9;k++)impact(D,12.4+k*.31+rnd()*.05,.07,{f0:1100,k:26,d:.16,s0:95,s1:60,sub:.4,pan:rnd()*1.2-.6});crowd(A,12.8,4.6,.07,{n:14});
 for(const t of[15.1,15.45,15.8])impact(D,t,.10,{f0:1300,k:26,d:.16,s0:120,s1:70,sub:.3,pan:.1});debris(D,16.0,.35,.12,.1,1);clink(D,16.25,.22,.1);shard(Q,16.3,1.1,1174,.05,1.7);breath(D,16.6,.45,.35,1);
 for(let i=0;i<14;i++)shard(Q,17.95+i*.15,.35+.03*i,587*[1,1.125,1.26,1.5,1.68,2][(i*5)%6],rnd()*1.6-.8,1.6);for(let i=0;i<12;i++)clink(D,18.0+i*.13,.09,rnd()*1.8-.9);whoosh(D,18.9,1.5,.45,{f0:400,f1:1500,peak:.7,p0:-.8,p1:.8});
 debris(D,20.7,.8,.22,.1,1);debris(D,21.4,.5,.25,0,1);for(let i=0;i<6;i++)clink(D,21.55+i*.07,.2,rnd()*.8-.4);impact(D,22.05,.55,{f0:3600,k:12,d:.6,s0:120,s1:60});metal(D,22.05,.5,{f:294,d:1.8,k:1.8});hum(D,22.0,2.6,.42,110,0);heart(D,21.0,.5);heart(D,21.5,.6);
 breath(D,22.95,.7,1.0,1);debris(D,23.1,.9,.32,0,1);breath(D,23.9,.6,.7,0);crowd(Q,24.9,1.9,.40,{n:40});crowd(Q,25.5,2.6,.75,{n:70});crowd(A,26.4,3.8,.55,{n:60});
 {const d=3.4;for(const p of[-.7,.7]){const a=noise(d);biquad(a,'hp',2400);env(a,u=>min(1,u*1.5)*min(1,(d-u)*1.2)*(.5+.5*rnd()));A.mono(a,25.2,.06,p);}}
 return S; }
