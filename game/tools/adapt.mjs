// node tools/adapt.mjs: checks the sharpness control with simulated machines, no browser
import {Adapt} from '../src/game/adapt.js';
const sim=(name,f,want)=>{const a=new Adapt();let k=1,ch=0,t=0,last=[];for(let i=0;i<60*120;i++){const ms=f(k,t);t+=ms/1000;const r=a.step(ms/1000);if(r){k=r;ch++;}last.push(ms);} const m=last.slice(-1000).reduce((x,y)=>x+y)/1000;console.log(want(k,m,ch)?'ok  ':'FAIL',name,'scale',k.toFixed(2),'ms',m.toFixed(1),'changes',ch);};
const v=(hz,c)=>Math.max(1000/hz,Math.ceil(c/(1000/hz)-1e-6)*1000/hz);
sim('fast, 60 Hz',k=>16.67,(k,m,c)=>k===1&&c===0); sim('fast, 120 Hz',k=>8.33,(k,m,c)=>k===1&&c===0); sim('50 Hz display',k=>20,(k,m,c)=>k===1&&c<4); sim('30 Hz battery mode',k=>33.3,(k,m,c)=>k===1&&c<4);
sim('slow GPU, no vsync wait',k=>Math.max(16.67,6+22*k*k),(k,m)=>k<.95&&m<19.6); sim('slow GPU with vsync steps',k=>v(60,6+16*k*k),(k,m)=>m<21); sim('slow CPU',k=>30,(k,m)=>k===1); sim('slow only for 20 s',(k,t)=>t<20?Math.max(16.67,30*k*k):16.67,(k,m)=>k>.95);
