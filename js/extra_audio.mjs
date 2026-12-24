// extra sounds for part two
import fs from 'fs'; import * as Y from './synth.mjs'; import {impact,whoosh,servo,step,hum,clink,windBed,fireBed,breath,heart,farwar,crowd,splash,siren} from './sfx.mjs';
const {SR,TAU,Bus,noise,biquad,svf,env,sat,rnd,metal,sub}=Y; const L=17.4; Y.reseed(91); const D=new Bus(L),Q=new Bus(L),A=new Bus(L);
// small sounds laid over part two: boots sprinting to the parked bike, and the line reeling the soldier in
for(const [t,g] of [[1.93,.9],[2.16,1],[2.39,1.1]]){impact(D,t,.55*g,{f0:1500,k:16,d:.30,s0:120,s1:58,sub:.8});clink(D,t+.03,.22,.1);splash(D,t+.01,.35,0);}
breath(D,2.0,.34,.45,1);whoosh(D,1.92,.5,.5,{f0:220,f1:900,peak:.9,p0:.3,p1:-.1});
clink(D,15.98,.7,-.2);servo(D,16.0,.40,.8,180,520,-.1);whoosh(D,16.0,.44,1.1,{f0:260,f1:2800,peak:.8,p0:-.4,p1:.3});impact(D,16.40,.7,{f0:1500,k:12,d:.5,s0:100,s1:46});metal(D,16.40,.5,{f:190,d:.5,k:5});
const n=D.L.length,d=Buffer.alloc(n*8);for(let i=0;i<n;i++){d.writeFloatLE(D.L[i],i*8);d.writeFloatLE(D.R[i],i*8+4);}fs.writeFileSync('out/extra2.f32',d);console.log('extra',n/SR);
