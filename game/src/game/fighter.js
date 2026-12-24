// shared by the soldier and the copies: position, blended pose, moves, sword trails
import {T,RY,RX,RZ,mm,mul3,xp,xv,norm,len,sub,lerp,clamp,damp,dampAng,wrap,sm,hyp,TAU,DEG,rand,org} from './math.js';
import {O,N,GUARD,RELAX,loco,airPose,sample,solve,blend,stride,MOVES,REACT} from './anim.js'; import {Trail} from './fx.js';
export class Fighter{ constructor(W,pos,o={}){ this.W=W;this.pos=[...pos];this.vel=[0,0,0];this.yaw=o.yaw||0;this.hp=this.maxHp=o.hp||100;this.r=o.r||.38;this.k=1; this.pose=Float64Array.from(GUARD);this.goal=new Float64Array(N);this.from=Float64Array.from(GUARD);this.fadeT=0;this.fadeD=0; this.ph=Math.random();this.speed=0;this.dir=0;this.lean=0;this.t=0;this.state='move';this.clip=null;this.combat=1;this.grounded=true;this.floor=0;this.spin=0;this.dual=!!o.dual;this.flash=0;this.trailA=new Trail(W.E.scene,o.trail);if(this.dual)this.trailB=new Trail(W.E.scene,o.trail);this.se=[0,1,0];this.sword=1;this.energy=.45;this.kb=[0,0,0];this.dead=false;this.hitSet=new Set();this.cutting=0;this.breath=rand(0,9);this.lookAt=null;this.time=0; }
 fwd(){return[Math.sin(this.yaw),0,Math.cos(this.yaw)];}
 centre(h=1.05){return[this.pos[0],this.pos[1]+h,this.pos[2]];}
 distTo(o){return hyp(o.pos[0]-this.pos[0],o.pos[2]-this.pos[2]);}
 yawTo(p){return Math.atan2(p[0]-this.pos[0],p[2]-this.pos[2]);}
 fade(d){this.from.set(this.pose);this.fadeT=0;this.fadeD=d;}
 play(name,fade=.06){ const c=MOVES[name]||REACT[name]; this.fade(MOVES[name]?0:fade); this.from.set(this.pose); this.clip=c;this.move=MOVES[name]?c:null;this.t=0;this.pt=0;this.hitSet.clear();this.spin=0;this.slammed=false;this.part=0; }
 stop(fade=.16){ this.fade(fade);this.clip=null;this.move=null;this.spin=0; }
 // the move's own forward step, cut short so that it ends at arm's length from the target
 lungeV(dt){ const m=this.move;if(!m?.lunge||this.lungeK===0)return 0; const [a,b,d]=m.lunge; if(this.t<a||this.t>b)return 0; return d*(this.lungeK??1)/(b-a); }
 inHit(){ const m=this.move;if(!m)return 0; const t=this.t; for(const [i,h] of [[1,m.hit],[2,m.hit2],[3,m.hit3]])if(h&&t>=h[0]&&t<=h[1])return i; return 0; }
 integrate(dt,{grav=22,free=false}={}){ const p=this.pos,v=this.vel,L=this.W.level; const kk=Math.exp(-7*dt); p[0]+=(v[0]+this.kb[0])*dt;p[2]+=(v[2]+this.kb[2])*dt;this.kb[0]*=kk;this.kb[2]*=kk; this.bump=this.out?null:L.resolve(p,this.r,1.7,free); if(L.ceil&&p[1]>L.ceil(p[2])-1.9){p[1]=L.ceil(p[2])-1.9;if(v[1]>0)v[1]=0;} const f=L.floor(p[0],p[2],p[1]); this.floor=f; if(this.grounded&&v[1]<=0){ if(p[1]-f>.42){this.grounded=false;} else {p[1]=damp(p[1],f,22,dt);if(Math.abs(p[1]-f)<.004)p[1]=f;v[1]=0;return;} } v[1]-=grav*dt;p[1]+=v[1]*dt; if(p[1]<=f&&v[1]<=0){p[1]=f;const i=-v[1];v[1]=0;if(!this.grounded){this.grounded=true;this.onLand?.(i);}}else this.grounded=false; }
 // works out the body for this frame
 animate(dt){ this.time+=dt; const g=this.goal,base=this.combat>.5?GUARD:RELAX; if(this.clip){ sample(g,this.clip,this.t,this.from); if(this.move?.spin){const [a,b,d]=this.move.spin;this.spin=d*sm((this.t-a)/(b-a));if(this.t>b)this.spin=0;} } else if(!this.grounded){ airPose(g,this.vel[1],this.flip||0); } else { this.ph=(this.ph+dt*this.speed/Math.max(.4,stride(this.speed))*this.speedK())%1; loco(g,base,this.ph,this.speed,this.dir,this.lean); }
   if(this.grounded&&!this.clip&&this.speed<.6){const b=Math.sin(this.time*1.9+this.breath);g[O.spine]+=.9*b;g[O.chest]+=.9*b;g[O.pel+1]+=.004*b;g[O.sp+1]+=.008*b;g[O.aL+2]+=1.2*b;}
   if(this.fadeD>0&&this.fadeT<this.fadeD){this.fadeT+=dt;blend(this.pose,this.from,g,sm(this.fadeT/this.fadeD));}else this.pose.set(g);
   const p=this.pose; // edge follows the cut
   const d=[p[O.sd],p[O.sd+1],p[O.sd+2]]; if(this.psd&&dt>0){const m=sub(d,this.psd),l=len(m);if(l/dt>2.5){const q=1/l;this.se=norm([lerp(this.se[0],m[0]*q,.5),lerp(this.se[1],m[1]*q,.5),lerp(this.se[2],m[2]*q,.5)]);}} this.psd=d; p[O.se]=this.se[0];p[O.se+1]=this.se[1];p[O.se+2]=this.se[2]; }
 speedK(){return 1;}
 root(){ let R=mul3(T(this.pos[0],this.pos[1],this.pos[2]),RY((this.yaw/DEG)+this.spin)); if(this.tumble){R=mul3(R,T(0,.95,0),RX(this.tumble),T(0,-.95,0));} if(this.scale&&this.scale!==1){const s=this.scale;R=mm(R,[s,0,0,0,0,s,0,0,0,0,s,0]);} return R; }
 build(now){ const look=this.lookAt; this.rig=this.makeRig?this.makeRig():solve(this.pose,this.root(),{dual:this.dual,lookAt:look,lookW:this.lookW??.5}); const S=this.rig.SA,c=this.cutting,k=this.bladeK||1; const tip=[1.42*k,0,0],mid=[.40*k,0,0]; const add=(tr,S)=>{ if(!S)return; const a=xp(S,mid),b=xp(S,tip); const L=tr.last; if(L&&now>L.t&&now-L.t<.08&&c>0){ // fill in between frames along the arc
      const n=Math.min(6,Math.ceil(len(sub(b,L.b))/.22)); for(let i=1;i<n;i++){const u=i/n,m=[0,1,2].map(j=>lerp(L.a[j],a[j],u)),dl=norm([0,1,2].map(j=>lerp(L.b[j]-L.a[j],b[j]-a[j],u))),l=1.02*k;tr.push(m,[m[0]+dl[0]*l,m[1]+dl[1]*l,m[2]+dl[2]*l],c,lerp(L.t,now,u));} } tr.push(a,b,c,now);tr.last={a,b,t:now}; }; if(this.sword>.5){add(this.trailA,S);if(this.trailB)add(this.trailB,this.rig.SB);} this.trailA.update(now,this.trailLife||.15);this.trailB?.update(now,this.trailLife||.15); }
 dispose(){this.trailA.dispose(this.W.E.scene);this.trailB?.dispose(this.W.E.scene);} }
