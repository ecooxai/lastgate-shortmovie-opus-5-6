// gun post: a machine head on a stand behind the barricade. A red beam says where, then a burst follows it. Cover stops it, a parry sends it home
import {table} from '../engine/assets.js'; import {T,RX,RY,RZ,S,mul3,xp,sub,norm,len,wrap,clamp,lerp,damp,hyp,rand} from './math.js';
const turn=(a,b,s)=>a+clamp(wrap(b-a),-s,s);
export class Turret{ constructor(W,pos,o={}){ this.W=W;this.kind='turret';this.name='GUN';this.K={score:420};this.home=[...pos];this.pos=[...pos];this.vel=[0,0,0];this.kb=[0,0,0];this.r=.55;this.hitR=1.0;this.maxHp=170*W.diff.hp*W.ramp;this.hp=this.maxHp;this.yaw=o.yaw??Math.PI;this.pitch=0;this.rise=0;this.wait=o.wait||0;this.ai='wake';this.t=0;this.cd=o.cd??rand(.6,1.6);this.flash=0;this.kick=0;this.n=0;this.h=o.drop||0;this.vy=0;this.seed=rand(3,30);this.at=0; }
 centre(){return[this.pos[0],this.pos[1]+1.15,this.pos[2]];}
 lockPoint(){return this.centre();} headPos(){return[this.pos[0],this.pos[1]+1.75,this.pos[2]];}
 targets(){return this.dead?[]:[{p:this.centre(),r:.55,e:this}];}
 leapTargets(){return this.dead?[]:[{p:this.centre(),r:.6,id:'body',range:15,pri:0}];}
 threat(){return null;}
 distTo(P){return hyp(P.pos[0]-this.pos[0],P.pos[2]-this.pos[2]);}
 get frame(){return mul3(T(this.pos[0],this.pos[1]+lerp(.55,1.18,this.rise),this.pos[2]),RY(this.yaw*180/Math.PI),RX(this.pitch+lerp(38,0,this.rise)-this.kick*5));}
 muzzle(s){return xp(this.frame,[s*.24,-.04,1.5]);}
 update(dt){ const W=this.W,P=W.player; this.t+=dt;this.at+=dt;this.flash=Math.max(0,this.flash-dt*7);this.kick=Math.max(0,this.kick-dt*9);this.kb=[0,0,0];this.vel=[0,0,0]; for(let i=0;i<3;i++)this.pos[i]=this.home[i];
  // thrown in from above
  if(this.h>0){this.vy+=30*dt;this.h-=this.vy*dt;this.t=0;if(this.h<=0){this.h=0;W.fx.shock(this.pos,1,.8);W.fx.dust(this.pos,9,1.2);W.sfx('slam',this.pos);W.shake(clamp(.6-this.distTo(P)*.03,.05,.4));}this.pos[1]+=this.h;if(!this.dead)return;}
  if(this.dead){this.rise=damp(this.rise,.25,5,dt);if(Math.random()<dt*14)W.fx.smoke(this.centre(),1,{s:.4,v:1.2,c:[.03,.03,.03]});if(this.at>5)this.gone=true;return;}
  if(this.ai==='wake'){ if(this.t>this.wait){if(!this.up){this.up=1;W.sfx('servo_big',this.pos,{v:.5});}this.rise=Math.min(1,this.rise+dt*1.5);if(this.rise>=1){this.ai='idle';this.t=0;}} return; }
  const c=this.centre(),q=[P.pos[0],P.pos[1]+1,P.pos[2]],d=this.distTo(P),ty=Math.atan2(q[0]-c[0],q[2]-c[2]),tp=Math.atan2(c[1]-q[1],Math.max(1,d))*180/Math.PI,fire=this.ai==='fire'; this.yaw=turn(this.yaw,ty,(fire?.42:this.ai==='aim'?2.2:1.6)*dt);this.pitch=damp(this.pitch,clamp(tp,-30,30),fire?2:7,dt);
  if(this.ai==='idle'){ this.cd-=dt; const other=W.enemies.some(e=>e!==this&&e.kind==='turret'&&!e.dead&&e.ai!=='idle'&&e.ai!=='wake'); if(this.cd<0&&!P.dead&&d<34&&!other){this.ai='aim';this.t=0;W.sfx('tell_red',this.pos);} }
  else if(this.ai==='aim'){ const T0=1.05,m=this.muzzle(0),f=this.fwd(),far=Math.min(36,d+3),e=[m[0]+f[0]*far,m[1]+f[1]*far,m[2]+f[2]*far],u=W.level.ray(m,e,.03),b=.5+.5*Math.sin(this.t*lerp(14,60,this.t/T0)); W.fx.line(m,[lerp(m[0],e[0],u),lerp(m[1],e[1],u),lerp(m[2],e[2],u)],.026,[7*b,.35*b,.15*b]);W.fx.light(m,[1,.12,.05],5,.05,6); if(this.t>T0){this.ai='fire';this.t=0;this.n=0;} }
  else if(fire){ const N=7; if(this.n<N&&this.t>this.n*.115){ const m=this.muzzle(this.n%2?1:-1),f=this.fwd(),j=.018,v=norm([f[0]+rand(-j,j),f[1]+rand(-j,j)*.5,f[2]+rand(-j,j)]),sp=25,R=40,u=W.level.ray(m,[m[0]+v[0]*R,m[1]+v[1]*R,m[2]+v[2]*R],.03); W.shoot({p:m,v:v.map(x=>x*sp),dmg:7,r:.24,by:this,backDmg:60,m:Math.min(2.2,u*R/sp),wall:u<1});this.n++;this.kick=1;W.sfx('gun',m,{v:.7});W.fx.light(m,[1,.55,.2],80,.06,10);W.fx.sparks(m,3,{c:[16,8,3],v:[3,9],d:v,sp:.3}); } if(this.n>=N&&this.t>N*.115+.25){this.ai='idle';this.t=0;this.cd=rand(1.3,2.3)/W.diff.aggr;} } }
 fwd(){const M=this.frame;return norm([M[2],M[6],M[10]]);}
 hurt(h){ const W=this.W;if(this.dead)return'none'; this.hp-=h.dmg;this.flash=1; if(h.heavy>=2||h.launch){this.ai='idle';this.t=0;this.cd=Math.max(this.cd,1.4);} if(this.hp>0)return'hit'; this.dead=true;this.at=0; const c=this.centre(); W.fx.boom(c,1.5);W.sfx('boom',c);W.shake(.4); const M=this.frame; for(const s of[-1,1])W.fx.part('r_pistB',mul3(M,T(s*.24,-.04,.2),RX(90),S(.85)),table.off.robot,[rand(-4,4),rand(4,8),rand(-4,4)],{seed:4,r:.15,glow:.6}); return'kill'; }
 build(){}
 draw(P){ const off=table.off.robot,c=.15+.5*(1-this.hp/this.maxHp)+(this.dead?.4:0),fl=Math.min(1,this.flash)*.35,p=this.pos,M=this.frame,put=(n,m,g=.1)=>P.put(n,m,off,this.seed,g,c,0,0,fl);
  for(let i=0;i<3;i++){const a=i*120+30;put('r_claw',mul3(T(p[0],p[1]+.62,p[2]),RY(a),RX(-42),S(1.15,1.45,1.15)));} put('r_stack',mul3(T(p[0],p[1]+.18,p[2]),S(.40,.42*lerp(.5,1,this.rise),.40)));
  put('r_head',mul3(M,S(.36,.34,.42)),.2); if(!this.dead){for(const s of[-1,1])put('r_pistB',mul3(M,T(s*.24,-.04,.22-.12*this.kick),RX(90),S(.85)));} for(const s of[-1,1])put('r_plate',mul3(M,T(s*.52,-.42,.30),RY(s*24),S(.62,.95,.7)));
  if(!this.dead){const hot=this.ai==='aim'||this.ai==='fire'?1:.35;this.W.fx.line(xp(M,[-.2,.16,.52]),xp(M,[.2,.16,.52]),.035,[14*hot,1.3*hot,.5*hot]);this.W.E.light(p[0],p[1]+1.3,p[2]-.6,[1,.2,.08],3*hot+1,5);} }
 dispose(){} }
