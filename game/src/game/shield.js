// the shield bearer's plate: it stops blade and shards from the front while he is not striking. Go round him, wait for his swing, or break it
import {table,meshes} from '../engine/assets.js'; import {O} from './anim.js'; import {T,RX,RY,RZ,S,mul3,xp,wrap,damp,lerp,norm,rand} from './math.js';
const ARM=[-48,-14,12,84,0];
const off=()=>table.off.robot;
// wanted size in metres; the mesh is centred on its own bounds
const SIZE=[.66,1.02,.12];let FIT=null;
const fit=()=>{if(FIT)return FIT;const m=meshes.r_plate,l=m.lo,h=m.hi,s=SIZE.map((v,i)=>v/(h[i]-l[i]));return FIT=mul3(S(...s),T(...l.map((v,i)=>-(v+h[i])/2)));};
export class Shield{ constructor(e,hp){this.e=e;this.hp=this.max=hp;this.u=1;this.shock=0;this.M=null;}
 get up(){const a=this.e.ai;return a==='chase'||a==='circle'||a==='land'||a==='drop'||a==='attack'&&(this.e.t<this.e.move.hit[0]-.2||this.e.t>this.e.move.dur-.12);}
 update(dt){this.u=damp(this.u,this.up?1:0,this.up?9:14,dt);this.shock=Math.max(0,this.shock-dt*5);}
 // the left arm holds it, whatever the rest of the body does
 pose(p){const k=.35+.65*this.u;for(let i=0;i<5;i++)p[O.aL+i]=lerp(p[O.aL+i],ARM[i],k);}
 // true: the blow is stopped
 stops(h){ const e=this.e,W=e.W; if(h.kind==='finish')return false; const rel=Math.abs(wrap(Math.atan2(h.from[0]-e.pos[0],h.from[2]-e.pos[2])-e.yaw)); if(rel>1.25)return false; if(!this.up){h.dmg*=.5;/* open, but the plate still covers half of him */return false;}
  const breaks=h.heavy>=2||h.launch||!['blade','shard','wave','shot'].includes(h.kind); this.hp-=h.dmg*(h.heavy?1.9:1); this.shock=1; if(breaks||this.hp<=0){this.smash(h);return true;} const d=norm([e.pos[0]-h.from[0],0,e.pos[2]-h.from[2]]);e.kb=[d[0]*2.2,0,d[2]*2.2];return true; }
 smash(h){ const e=this.e,W=e.W,d=norm([e.pos[0]-h.from[0],0,e.pos[2]-h.from[2]]),p=this.M?[this.M[3],this.M[7],this.M[11]]:e.centre(1.1); e.shield=null; W.fx.part('r_plate',this.M,off(),[d[0]*4+rand(-2,2),6.5,d[2]*4+rand(-2,2)],{seed:7,r:.3,glow:.5}); W.fx.sparks(p,46,{c:[16,9,4],v:[3,13]});W.fx.light(p,[1,.6,.3],150,.3);W.sfx('break',p);W.shake(.3);W.stop(.07);W.ui?.toast('SHIELD BROKEN');W.addScore(80);e.stun(1.7);const P=W.player;P.storm=Math.min(100,P.storm+4); }
 matrix(R){ const u=this.u,k=this.shock*this.shock; return this.M=mul3(R,T(lerp(.46,.14,u),lerp(.86,1.02,u),lerp(.24,.63,u)-.08*k),RY(lerp(62,8,u)),RX(-6-8*k),RZ(lerp(14,3,u)),fit()); }
 draw(P,R){ const M=this.matrix(R),e=this.e,w=1-this.hp/this.max; P.put('r_plate',M,off(),7,.12+.5*this.shock,.12+.5*w,0,.25+.6*w,Math.min(1,e.flash)*.3); } }
