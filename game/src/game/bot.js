// plays the game with the same commands a person has. skill 0..1: how often it reacts to an attack
import {wrap,hyp} from './math.js'; import {idle} from './input.js'; import {rideBot} from './ride.js';
export function makeBot({skill=.85,seed=1,tempo=1}={}){ let r=seed*7919%2147483647; const rnd=()=>(r=r*48271%2147483647)/2147483647; const mem={}; let cd=0,plan=null,seen=null,hold=0,hv=0;
 return W=>{ const c=idle(),P=W.player,dt=1/60; cd-=dt; if(hv>0){hv-=dt;c.held.heavy=true;} if(hold>0){hold-=dt;c.held.parry=true;} if(P.dead||P.cine)return c; if(P.ride)return rideBot(W,c,rnd,skill,mem); const L=W.enemies.filter(e=>!e.dead&&!e.gone&&e.targetable!==false); const go=(p,m=1)=>{c.dir=Math.atan2(p[0]-P.pos[0],p[2]-P.pos[2]);c.mag=m;};
  // danger first
  for(const e of L){ const k=e.threat?.(P); if(k){ if(k.t<.13&&seen!==k.id){seen=k.id;if(rnd()<skill){if(k.jump){c.hit.jump=true;return c;}if(!k.red&&rnd()<.4){c.hit.parry=true;hold=.05;return c;}c.hit.dodge=true;c.mag=1;c.dir=k.dir??Math.atan2(P.pos[0]-e.pos[0],P.pos[2]-e.pos[2])+(rnd()<.5?1.3:-1.3);return c;}} } }
  for(const s of W.shots)if(s.kind==='bolt'&&!s.back&&seen!==s){const d=Math.hypot(s.p[0]-P.pos[0],s.p[1]-P.pos[1]-1,s.p[2]-P.pos[2]);if(d<4.2){seen=s;if(rnd()<skill){if(rnd()<.6)c.hit.parry=true;else{c.hit.dodge=true;c.mag=1;c.dir=P.yaw+1.5;}return c;}}}
  for(const s of W.shots)if(s.kind==='ewave'&&!s.done&&seen!==s&&hyp(s.p[0]-P.pos[0],s.p[2]-P.pos[2])<3){seen=s;if(rnd()<skill){c.hit.jump=true;return c;}}
  for(const s of W.shots)if(s.kind==='shell'&&seen!==s&&s.at-s.l<.5&&hyp(s.p[0]-P.pos[0],s.p[2]-P.pos[2])<s.R){seen=s;if(rnd()<skill){c.hit.dodge=true;c.mag=1;c.dir=Math.atan2(P.pos[0]-s.p[0],P.pos[2]-s.p[2]);return c;}}
  if(W.choice)c.hit['c'+(1+Math.floor(rnd()*3))]=true;
  if(!L.length){const g=W.goal;if(g){go(g);c.sprint=hyp(g[0]-P.pos[0],g[2]-P.pos[2])>6;c.held.dodge=c.sprint;if(P.combat&&0)c.mag=0;const dx=P.pos[0]-(P.bx??1e9),dz=P.pos[2]-(P.bz??1e9);P.bt=(P.bt||0)+dt;if(P.bt>.5){if(hyp(dx,dz)<.5&&hyp(g[0]-P.pos[0],g[2]-P.pos[2])>1.5)c.hit.jump=true;P.bx=P.pos[0];P.bz=P.pos[2];P.bt=0;}}return c;}
  if(P.storm>=100&&(L.length>=3||L.some(e=>e.boss||e.big))&&cd<0){c.hit.storm=true;cd=.6;return c;}
  // leap when something offers itself
  const lt=L.find(e=>(e.dizzy&&(e.big||e.flying))||e.offer); if(lt&&cd<0){const q=lt.leapTargets?.()[0];if(q){const d=hyp(q.p[0]-P.pos[0],q.p[2]-P.pos[2]);if(P.lock!==lt)P.lock=lt;if(d>(q.range||17)-2){go(q.p);return c;}if(d>2){c.hit.leap=true;cd=.35;}else{go(q.p);c.mag=-1;c.dir+=Math.PI;c.mag=1;}return c;}}
  if(P.offh&&cd<0&&(P.offh<5||L.some(e=>e.big||e.flying))&&rnd()<.2){c.hit.throw=true;cd=.4;return c;}
  let best=null,bs=1e9;for(const e of L)for(const q of e.targets()){const d=hyp(q.p[0]-P.pos[0],q.p[2]-P.pos[2])-q.r+(e.flying&&q.p[1]>P.pos[1]+4?14:0);if(d<bs){bs=d;best=q;best.e=e;}} if(!best)return c; const fly=best.p[1]>P.pos[1]+4; if(fly&&best.e.leapTargets&&cd<0&&bs<28){P.lock=best.e;c.hit.leap=true;cd=.9;return c;}
  if(bs>2.3){go(best.p);c.sprint=bs>9;c.held.dodge=c.sprint;P.bt=(P.bt||0)+dt;if(P.bt>.6){if(hyp(P.pos[0]-(P.bx??1e9),P.pos[2]-(P.bz??1e9))<.4)c.hit.jump=true;P.bx=P.pos[0];P.bz=P.pos[2];P.bt=0;}} else if(cd<=0){ c.dir=Math.atan2(best.p[0]-P.pos[0],best.p[2]-P.pos[2]); const x=rnd(); if(x<(best.e.shield?.up?.55:.14)){c.hit.heavy=true;hv=rnd()*.8;cd=.5+hv;}else{c.hit.light=true;cd=.17*tempo;if(tempo>1&&rnd()<.22)cd+=.5*tempo*rnd();} }
  return c; }; }
