// the people of the city: they run for the gate, or stand and wave until somebody comes for them
import {table} from '../engine/assets.js'; import {T,RY,S,mul3,rand,clamp,lerp,damp,wrap} from './math.js';
const RUN=12, STRIDE=2.85, MIX=[1,0,2,3,4,1,0,3,2,4], WAVE=[0,1,3];
export class Folk{ constructor(W){ this.W=W;this.L=[];this.out=0;W.ticks.push(dt=>this.update(dt));W.draws.push(P=>this.draw(P)); }
 clear(){this.L.length=0;this.out=0;}
 add(x,z,o={}){ const i=this.n=(this.n||0)+1; const p={v:o.wait?WAVE[i%3]:MIX[i%10],c:(i*3)%5,s:rand(.93,1.06),x,z,lane:x,vx:0,sp:rand(4.5,5.7),ph:Math.random(),yaw:Math.PI,wait:!!o.wait,late:o.late||0,look:0,seed:i%900+1};this.L.push(p);return p; }
 // n people already on their way, between z0 and z1
 stream(n,z0,z1){ for(let i=0;i<n;i++){const s=i%2?1:-1;let x=s*rand(1.4,6.5),z=lerp(z0,z1,(i+Math.random())/n);if(!this.free(x,z))x=s*rand(6,9);this.add(x,z);} }
 wait(x,z,n){ const g=[];for(let i=0;i<n;i++){const a=i/n*6.28+.6;g.push(this.add(x+Math.cos(a)*.75,z+Math.sin(a)*.75,{wait:true}));}return g; }
 go(g){ g.forEach((p,i)=>{p.wait=false;p.late=.15+i*.3;p.lane=p.x*.55;}); }
 free(x,z){ for(const b of this.W.level.at(x,z)){if(b.off||b.top<.45)continue;const dx=x-b.x,dz=z-b.z;if(Math.abs(dx*b.cs+dz*b.sn)<b.hx+.5&&Math.abs(-dx*b.sn+dz*b.cs)<b.hz+.5)return false;}return true; }
 update(dt){ const W=this.W,H=W.player.pos; for(let i=this.L.length-1;i>=0;i--){ const p=this.L[i];
   if(p.wait||p.late>0){p.ph+=dt*1.5;p.yaw+=clamp(wrap(Math.atan2(H[0]-p.x,H[2]-p.z)-p.yaw),-dt*4,dt*4);if(!p.wait)p.late-=dt;continue;}
   // look ahead a few steps and take the nearest free way
   if((p.look-=dt)<0){p.look=.22;const gate=clamp((p.z+20)/-22),home=lerp(p.lane,Math.sign(p.lane||1)*Math.min(1.1,Math.abs(p.lane)),gate);let best=1e9,to=p.x;for(let k=-5;k<=5;k++){const x=p.x+k*.8;if(Math.abs(x)>10.6)continue;let c=Math.abs(x-home)*.5+Math.abs(k)*.35;for(const d of[.9,2,3.4])if(!this.free(lerp(p.x,x,Math.min(1,d/2.2)),p.z-d))c+=9/d;const hx=x-H[0],hz=p.z-2-H[2];if(hx*hx+hz*hz<2.6)c+=4;for(const e of W.enemies)if(!e.dead&&!e.flying&&Math.abs(e.pos[2]-p.z+2.5)<3&&Math.abs(e.pos[0]-x)<1.6)c+=3;if(c<best){best=c;to=x;}}p.to=to;}
   const vx=clamp((p.to-p.x)*2.6,-3.4,3.4);p.vx=damp(p.vx,vx,7,dt);const vz=-Math.sqrt(Math.max(4,p.sp*p.sp-p.vx*p.vx));p.x+=p.vx*dt;p.z+=vz*dt;const q=[p.x,0,p.z];if(p.z>-40){W.level.resolve(q,.28,1.7,true);p.x=q[0];p.z=q[2];}
   p.yaw+=wrap(Math.atan2(p.vx,vz)-p.yaw)*Math.min(1,dt*9);p.ph+=dt*p.sp/STRIDE/p.s; if(p.z<-53){this.L.splice(i,1);this.out++;} } }
 draw(P){ for(const p of this.L){ const still=p.wait||p.late>0,c=((p.ph%1)+1)%1; let m,y=0; if(still){const k=Math.floor(c*6);m='fu'+(WAVE.includes(p.v)?p.v:0)+'_'+(k<4?k:6-k);}else{m='fk'+p.v+'_'+Math.floor(c*RUN)%RUN;y=.05*Math.abs(Math.sin(c*6.283));} P.put(m,mul3(T(p.x,y,p.z),RY(p.yaw*57.29578),S(p.s)),table.off['cl'+p.c],p.seed); } } }
