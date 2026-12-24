// puts rig parts into the instanced pools
import {mm,mul3,T,RZ,S,xp,lerp,clamp,axisRot,rng,sm} from './math.js';
import {table} from '../engine/assets.js';
import {heroInst} from '../../../js/herorig.mjs';
const N=18, SPIN=[...Array(N)].map((_,i)=>{const r=rng(i*7+3);const a=[(r()-.7)*.9,(r()-.5)*.9,(r()-.5)*.8];return{a,ax:[r()-.5,r()-.5,r()-.5]};});
const J=[...Array(N)].map((_,i)=>{const j=((i*37)%11)/11-.5;return mul3(T(.010*j,.016*j,.006*j),RZ(j*26),S(1.10-.25*Math.abs(j),1.12,1.3));});
// a: how much of the blade is assembled, 0..1. out: bitmask of shards that have flown away (special move)
export function putSword(P,SW,{a=1,e=.8,elite=false,k=1,flash=0,skip=0}={}){ const off=elite?table.off.elite:table.off.hero; P.put('h_hilt',SW,off,2,e*1.2,0,0,0,flash); if(a<=.01)return; const SH=table.shards;
  for(let i=0;i<N;i++){ if(skip>>i&1)continue; const s=SH[i],d=clamp((a*1.35-s.u*.75)/.45); if(d<=0)continue; let M;
    if(d>=1)M=mm(SW,[k,0,0,.165+(s.home[0]-.165)*k,0,k,0,s.home[1]*k,0,0,k,0]); else { const q=1-(1-d)**3,f=SPIN[i],p=[lerp(s.home[0]*.4+f.a[0],s.home[0],q),lerp(s.home[1]+f.a[1],s.home[1],q),lerp(f.a[2],0,q)]; M=mul3(SW,T(.165+(p[0]-.165)*k,p[1]*k,p[2]*k),axisRot(f.ax,(1-q)*420),S(k*Math.max(.001,sm(d/.12)))); }
    if(elite)M=mm(M,J[i]); P.put('bs'+i,M,off,i,e+(d>.9&&d<1?2.5:0),elite?.18:0,0,0,flash); } }
export function putHero(P,r,{off=table.off.hero,flash=0,burn=0,heat=1,rim=0}={}){ for(const q of r.list){ if(q.part==='helmglow'){P.put('h_helmglow',q.M,off,1,q.cus[0]*heat);continue;} P.put('h_'+q.part,q.M,off,1,q.cus[0],q.cus[1]||burn,0,0,flash,rim);} }
export function putElite(P,r,{flash=0,burn=0,eye=1,seed=9,rim=.55}={}){ const off=table.off.elite; for(const q of r.list){ if(/visor|glow|helm/.test(q.part))continue; P.put('h_'+q.part,q.M,off,seed,q.part==='chest'?0:Math.max(.02,eye*.8),.18+burn,0,0,flash,rim);} P.put('e_head',r.J.head,off,seed+8,0,.18+burn,0,0,flash,rim); P.put('e_back',r.J.chest,off,seed+14,0,.18+burn,0,0,flash,rim); }
export const EYE=[[0,-.074,.020],[0,-.030,.062],[0,.030,.098],[0,.060,.066],[0,.086,.020]];
