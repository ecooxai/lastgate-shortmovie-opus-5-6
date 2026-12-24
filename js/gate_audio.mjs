// the gate shot, 2.4 seconds: rain, running feet, frightened voices, two great doors closing, and one pair of boots going the other way
import fs from 'fs'; import * as Y from './synth.mjs'; import {impact,whoosh,servo,step,hum,clink,windBed,fireBed,breath,heart,farwar,crowd,splash,siren} from './sfx.mjs';
const {SR,TAU,Bus,noise,biquad,svf,env,sat,rnd,metal,sub}=Y; const L=3.6; Y.reseed(77); const D=new Bus(L),Q=new Bus(L),A=new Bus(L);
windBed(A,0,3.4,.6,300);farwar(A,0,3.2,.9);fireBed(A,0,3.2,.25,.4);{const a=noise(3.4);svf(a,u=>5200,.6,'hp');env(a,u=>.16*Math.min(1,u*8)*Math.min(1,(3.4-u)*2));A.mono(a,0,.30,-.3);A.mono(a.slice().reverse(),0,.30,.3);}
crowd(D,0,2.7,.62,{joy:.35,n:44});siren(Q,0,2.6,.20,.45);
for(let k=0;k<70;k++){const q=k*.036+rnd()*.03;impact(D,q,.06+.06*rnd(),{f0:1700,k:34,d:.16,s0:130,s1:70,sub:.5,crack:1500,pan:(rnd()*2-1)*.85});if(k%3===0)splash(D,q,.24,(rnd()*2-1)*.8);}
servo(Q,0,2.5,.55,40,54,0);metal(Q,.04,.8,{f:74,d:2.0,k:2.4,pan:-.2});metal(Q,1.1,.5,{f:92,d:1.6,k:2.4,pan:.25});
for(const t of[.28,.84,1.40,1.96])impact(D,t,.34,{f0:1300,k:18,d:.28,s0:110,s1:56,sub:.7});for(const t of[.9,1.7,2.3])clink(D,t,.10,.1);
step(Q,1.55,.62,0);hum(Q,1.3,1.6,.30,58);breath(D,1.75,.4,.35,1);heart(D,1.85,.8);
// a low string bed that leans into the first note of part one
for(const [f,p] of[[36.71,-.3],[55,.3],[73.42,0],[110.0,.15]]){const n=3.4*SR|0,a=new Float32Array(n);let p1=0,p2=0;for(let i=0;i<n;i++){const u=i/SR;p1+=f*(1+.0022*Math.sin(TAU*5.1*u+f))/SR;p2+=f*1.004/SR;a[i]=((p1%1)*2-1+(p2%1)*2-1)*.5*Math.min(1,u*1.2)*Math.min(1,(3.4-u)*1.4)*(.55+.45*u/2.4);}svf(a,u=>260+380*Math.min(1,u/2.4),.8,'lp');D.mono(a,0,.20,p);}
const hall=(d,m)=>{const n=d*SR|0,h=[new Float32Array(n),new Float32Array(n)];for(const c of h)for(let i=0;i<n;i++)c[i]=(rnd()*2-1)*Math.exp(-i/SR*2.6)*m;return h;}; // sparse room: 900 taps
const mix=new Bus(L);for(const c of['L','R']){const o=mix[c];for(let i=0;i<o.length;i++)o[i]=D[c][i]*.95+Q[c][i]*.95+A[c][i]*.8;const src=Q[c],R=c==='L'?1:7;for(let k=0;k<700;k++){const dl=(.018+2.0*Math.pow(rnd(),1.7))*SR|0,g=(rnd()<.5?-1:1)*Math.exp(-dl/SR*2.4)*.030;for(let i=dl;i<o.length;i++)o[i]+=src[i-dl]*g;}}
let s=0;for(let i=0;i<2.4*SR;i++)s+=mix.L[i]**2;const g=.150/Math.sqrt(s/(2.4*SR));const n=mix.L.length,d=Buffer.alloc(44+n*4);d.write('RIFF',0);d.writeUInt32LE(36+n*4,4);d.write('WAVEfmt ',8);d.writeUInt32LE(16,16);d.writeUInt16LE(1,20);d.writeUInt16LE(2,22);d.writeUInt32LE(SR,24);d.writeUInt32LE(SR*4,28);d.writeUInt16LE(4,32);d.writeUInt16LE(16,34);d.write('data',36);d.writeUInt32LE(n*4,40);
for(let i=0;i<n;i++){const u=i/SR,f=Math.min(1,u*6)*(u>2.4?Math.max(0,1-(u-2.4)/1.1)**1.5:1);for(const[c,o]of[['L',0],['R',2]]){let x=mix[c][i]*g*f;const m=Math.abs(x);if(m>.6)x=Math.sign(x)*(.6+.27*Math.tanh((m-.6)/.27));d.writeInt16LE(Math.round(x*32000),44+i*4+o);}}fs.writeFileSync('out/gate_mix.wav',d);console.log('gate',n/SR,'gain',g.toFixed(2));
