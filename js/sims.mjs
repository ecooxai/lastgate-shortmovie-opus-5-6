import {rng} from './m.mjs';
export const SIMS={
 // big detonation. grid cell .28 m
 blast:{n:[144,112,144],frames:52,fps:24,sub:4,buoy:46,weight:2,vort:16,dissD:.16,dissT:1.15,noise:1.3,floor:1,src:(t)=>{const r=rng(5),o=[];if(t<.16)for(let i=0;i<20;i++){const a=r()*6.28,b=r()*2-1,q=5+r()*11;o.push({p:[72+Math.cos(a)*q,34+b*11,72+Math.sin(a)*q],r:6+r()*6,vel:[Math.cos(a)*(30+r()*130),20+b*80+r()*40,Math.sin(a)*(30+r()*130)],radial:85,dens:1,temp:1.9,expand:20*(1-t/.16)});}else if(t<.5)for(let i=0;i<5;i++){const a=r()*6.28;o.push({p:[72+Math.cos(a)*6,34+r()*10,72+Math.sin(a)*6],r:5,vel:[0,30,0],radial:10,dens:.9,temp:1.5*(1-(t-.16)/.34),expand:3});}return o;}},
 // ground impact: dust thrown out and up. cell .13 m
 slam:{n:[152,72,152],frames:44,fps:24,sub:4,buoy:0,weight:5,vort:15,dissD:.42,dissT:3,noise:1.4,floor:1,src:t=>{const r=rng(9),o=[];if(t<.22){const k=1-t/.26;for(let i=0;i<22;i++){const a=i/22*6.28+r()*.35,q=7+r()*12;const h=r()<.3;o.push({p:[76+Math.cos(a)*q,3+r()*2,76+Math.sin(a)*q],r:3.4+r()*4,vel:[Math.cos(a)*(h?120:330+r()*260)*k,(h?250+r()*170:26+r()*60)*k,Math.sin(a)*(h?120:330+r()*260)*k],radial:20,dens:1,temp:0,expand:5*k});}}return o;}},
 // burning wreck, looping
 fire:{n:[80,144,80],frames:60,fps:24,warm:48,sub:3,buoy:88,weight:0,vort:14,dissD:.55,dissT:2.3,noise:1.6,floor:1,src:t=>{const o=[];for(let i=0;i<6;i++){const a=i*1.05+Math.sin(t*2.1+i)*.4,q=i?9+3*Math.sin(t*3+i*2):0;o.push({p:[40+Math.cos(a)*q,4,40+Math.sin(a)*q],r:6.0+1.6*Math.sin(t*7+i*3),vel:[Math.sin(t*5+i)*8,34,Math.cos(t*4+i)*8],radial:4,dens:.55,temp:1.25+.35*Math.sin(t*9+i*1.7),expand:1.2});}return o;}},
 // jet of steam / hot gas, straight up
 jet:{n:[80,120,80],frames:40,fps:24,sub:4,buoy:0,weight:-6,vort:18,dissD:1.0,dissT:3,noise:1.2,floor:0,src:t=>t<.55?[{p:[40,8,40],r:4.5,vel:[6*Math.sin(t*31),330*(1-t*.8),6*Math.cos(t*27)],radial:10,dens:1,temp:0,expand:2}]:[]}
};
