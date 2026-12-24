// the places of the tower chapter and the rules that belong to them: glass that breaks, desks that fly, enemies that fall out
import {T,RX,RY,RZ,S,mul3,rand,pick,clamp,hyp,lerp,damp} from './math.js'; import {LOOKS} from '../engine/looks.js'; import {Level} from './level.js'; import {table,meshes} from '../engine/assets.js';
import {G as EG} from '../engine/render.js'; import {towerMeshes,Lay,Glass,Soft,skyline,Y,Z,HX,BAY,CEIL,ROOF} from './tower.js';
const ZA=Z,ZB=Z+30,ZC=Z+60,ZD=Z+90,HIGH=11.2;
const rng=s=>()=>(s=s*48271%2147483647)/2147483647;
// what both floors share: panes, soft things, falling out
const common=(W,G,soft)=>{ W.glass=G;W.soft=soft;W.props.soft=soft; W.unbuild=()=>{G.dispose();W.glass=null;W.soft=null;W.props.soft=null;W.unbuild=null;W.fx.indoor=false;W.E.amb.intensity=W.amb0;}; W.amb0=W.E.amb.intensity;W.env0=W.E.scene.environmentIntensity; };
// ceiling lamps: some dead, some failing
const lampTick=W=>dt=>{ for(const s of W.rings||[])W.E.light(s.x,s.y-2.2,s.z,[.84,.92,1],70*(W.power??1),15); const t=W.time,P=W.player.pos,q=W.lamps; let n=0; for(const l of q){ const s=l.s,z=s.z-P[2],x=s.x-P[0],d2=z*z+x*x; let k=l.k; if(l.f)k*=Math.sin(t*l.f)+Math.sin(t*l.f*2.7+l.s.seed)>-.3?1:.06; k*=W.power??1; if(l.dead)k=0; s.heat=k; if(k>.1&&d2<200&&++n<40)W.E.light(s.x,s.y-1.1,s.z,l.c||[1,.90,.76],l.i*k,10); } };
export const office={ bundles:['avenue','ship'],bed:{rain:.16,wind:.12,war:.2}, build(W){ const E=W.E;towerMeshes();E.pools.statics=[]; const l=new Lay(),r=rng(77),G=new Glass(W);
  const L=W.level=new Level({x0:-HX+.15,x1:HX-.15,z0:ZA+.4,z1:ZD-.6,y:Y});L.cam={x0:-HX+.45,x1:HX-.45,z0:ZA+.35,z1:ZD-.5};L.edge={x0:-HX-.1,x1:HX+.1,z0:ZA-1,z1:ZD+1};L.ceil=z=>Y+(z>ZB&&z<ZC?HIGH-.15:CEIL-.12);
  // outer walls, both storeys. the server hall has panels where the others have glass
  for(let i=0;i<30;i++)for(const s of[-1,1]){const z=ZA+1.5+i*BAY,M=mul3(T(s*HX,Y,z),s>0?RY(0):RY(180)); l.put('w_bay',M);l.put('w_bay',mul3(T(0,5.7,0),M)); if(i<20)for(let k=0;k<2;k++)G.add(s*(HX+.02),Y+.12+k*5.7,z,BAY-.16,CEIL-.36);else l.put('w_wall',mul3(T(s*(HX-.16),Y,z),RY(90)));}
  for(let i=0;i<9;i++)for(const [z,f] of[[ZA,0],[ZD,0],[ZB,1],[ZC,1]]){const x=-12.6+i*3.0-.0;if(f&&Math.abs(x)<3.2){continue;}l.put('w_wall',T(x,Y,z));if(z===ZB||z===ZC)l.put('w_wall',mul3(T(x,Y+5.7,z),RY(0)));}
  for(const z of[ZB,ZC]){l.put('w_head',T(0,Y+3.5,z));l.put('w_head',T(0,Y+5.1,z));l.put('w_head',T(0,Y+6.9,z));l.put('w_head',T(0,Y+8.7,z));l.put('w_head',T(0,Y+9.7,z));}
  // the partitions, dressed on the side that is seen: [z, facing]
  { const q=rng(41),kinds=['w_shelf','w_screen','w_board','w_shelf',null];let n=2; for(const [z,d,door,hi] of[[ZA,1,0,0],[ZB,-1,1,0],[ZB,1,1,1],[ZC,-1,1,1]])for(let i=0;i<9;i++){const x=-12.6+i*3;if(door&&Math.abs(x)<3.2)continue; const M=mul3(T(x,Y,z),RY(d>0?0:180)); const k=kinds[n++%5];if(k!=='w_shelf')l.put('w_dado',M,{seed:q()*60}); if(k)l.put(k,mul3(M,T((q()-.5)*.5,0,0)),{seed:q()*60,heat:k==='w_screen'?.55+.3*q():1}); if(!hi)l.put('w_duct',mul3(M,T(0,CEIL-.42,0)),{seed:q()*60}); } }
  // ceilings
  for(let x=-10.5;x<14;x+=7)for(let z=ZA+3;z<ZD;z+=6){const b=z>ZB&&z<ZC;l.put('w_ceil',T(x,Y+(b?HIGH:CEIL),z));}
  // zone A and C: columns, lamps
  const cols=[]; for(let z=ZA+5;z<ZD;z+=10)if(z<ZB||z>ZC)for(const x of[-8.4,8.4]){l.put('w_col',T(x,Y,z));cols.push([x,z,.36]);} for(const z of[ZB+5,ZB+15,ZB+25])for(const x of[-10.6,10.6]){l.put('w_colH',T(x,Y,z));cols.push([x,z,.42]);}
  for(let z=ZA+2.2;z<ZD;z+=3.75)if(z<ZB||z>ZC)for(const x of[-11.6,-4.2,4.2,11.6])l.put('w_lamp',mul3(T(x,Y+CEIL-.08,z),RY(90)),{seed:r()*60});
  for(let z=ZB+1.5;z<ZC;z+=3)for(const s of[-1,1])l.put('w_gal',mul3(T(s*HX,Y+CEIL+.5,z),RY(s>0?180:0)));
  for(const [x,z,y] of[[-3.4,ZB+7,7.0],[3.2,ZB+14,7.8],[-2.6,ZB+22,6.8]])l.put('w_ring',T(x,Y+y,z),{seed:1});
  // desks in A
  const desks=[]; for(let z=ZA+7;z<ZB-3;z+=3.3)for(const x of[-11.4,-5.9,5.9,11.4]){if(r()<.2||Math.abs(x)>7&&Math.abs((z-ZA-5)%10)<.6)continue;const a=(r()-.5)*26+(r()<.5?0:180);desks.push([x+(r()-.5)*.6,z,a]);}
  const sofas=[[-6.2,ZB+4,20],[6.4,ZB+9,-100],[-6.6,ZB+18.5,95],[6.2,ZB+25,-70]],trees=[[-5.2,ZB+11.5],[5.6,ZB+18.5],[0,ZB+26.5]];
  desks.forEach(([x,z,a],i)=>{l.put('w_desk',mul3(T(x,Y,z),RY(a)));const c=mul3(T(x,Y,z),RY(a),T((r()-.5)*.5,0,.72+r()*.35),RY((r()-.5)*80+180));l.put('w_chair',c);}); for(const [x,z,a] of sofas)l.put('w_sofa',mul3(T(x,Y,z),RY(a))); for(const [x,z] of trees)l.put('w_tree',mul3(T(x,Y,z),RY(r()*360)));
  const racks=[];for(let z=ZC+5;z<ZD-7;z+=.84)for(const x of[-7.2,-2.6,2.6,7.2]){const k=((z-ZC-5)/.84|0)%11;if(k>6)continue;racks.push([x+(x>0?.0:0),z]);} racks.forEach(([x,z])=>l.put('w_rack',mul3(T(x,Y,z),RY(90)),{seed:r()*40}));
  for(let i=0;i<14;i++){const x=(r()-.5)*22,z=ZA+4+r()*24;l.put('w_paper',mul3(T(x,Y+.01,z),RY(r()*360)));}
  skyline(l,0,Z+40,46,8);/* without the one that stands in the sun */ W.L=E.pools.addStatics(l.done(),{lod:5,minPx:260}); for(const s of W.L)if(/^t\d/.test(s.name))s.min=1e4;
  // solid things
  const soft=new Soft(W);let di=0; for(const s of W.L){ if(s.name==='w_desk'){const b=L.addMesh(s.name,s.M,{kt:.72});b.top=Y+.78;const ch=W.L.find(q=>q.name==='w_chair'&&Math.hypot(q.x-s.x,q.z-s.z)<1.6&&!q.used);if(ch)ch.used=1;soft.add(b,[s,ch].filter(Boolean),{hp:12,paper:1,bits:[['w_top',.75,1],['w_div',1.0,1],['w_mon',1.0,1],['w_chair',.1,1]]});}
   else if(s.name==='w_sofa')L.addMesh(s.name,s.M,{});else if(s.name==='w_tree'){const b=L.addMesh(s.name,s.M,{});b.hx=b.hz=1.25;b.top=Y+.6;b.r=1.8;} else if(s.name==='w_rack'){const b=L.addMesh(s.name,s.M,{k:1});b.top=Y+2.24;soft.add(b,[s],{hp:55,spark:46,bits:[['w_door',.6,1],['w_door',1.6,1],['w_mon',1.2,2]]});} else if(s.name==='w_wall'&&Math.abs(s.M[0])>.5){const b=L.addMesh(s.name,s.M,{k:1});b.r+=.2;} else if(/^w_col/.test(s.name)){const b=L.addMesh(s.name,s.M,{});b.hx=b.hz=s.name==='w_col'?.38:.44;b.r=.7;} }
  // shutters between the rooms
  W.gates=[ZB,ZC].map(z=>{const l=new Lay();l.put('w_shut',T(0,Y,z));const s=E.pools.addStatics(l.done(),{minPx:9999})[0];const b={x:0,z,cs:1,sn:0,hx:4,hz:.12,top:Y+3.5,bot:Y,name:'gate',r:4.1};L.boxes.push(b);return{s,b,u:0,to:0,z};}); L.grid();
  W.rings=W.L.filter(s=>s.name==='w_ring'); W.lamps=W.L.filter(s=>s.name==='w_lamp').map(s=>{const q=r(),c=s.z>ZC;return{s,k:c?1:q<.16?0:.85+.25*r(),f:q>.82?4+r()*9:0,i:c?13:17,cz:c};});
  G.build(); E.setRoad({w:HX*2,l:90,z:Z+45,y:Y,lanes:false,tile:true}); E.setLook(LOOKS.tower); common(W,G,soft); W.fx.indoor=true;W.wet=.12;W.wind=[-.8,.1,.3];W.fx.clear();W.fx.dustC=[.12,.115,.11];W.power=1;W.dark=0;
  // broken already: the first look out
  for(const q of G.p)if(q.y<Y+1&&(q.z>ZA+9&&q.z<ZA+14&&q.x<0||q.z>ZB+12&&q.z<ZB+17&&q.x>0))G.set(q,2);
  W.ticks.push(lampTick(W),dt=>{ const P=W.player.pos,c=clamp((W.cam.pos[2]-ZC+2)/5); W.dark=damp(W.dark||0,c||0,3,dt); E.amb.intensity=W.amb0*lerp(1,.36,W.dark);E.scene.environmentIntensity=W.env0*lerp(1,.32,W.dark);EG.fogD.value=LOOKS.tower.fog*lerp(1,.22,W.dark);
   for(const g of W.gates){ if(g.u!==g.to){g.u=clamp(g.u+Math.sign(g.to-g.u)*dt*.8);const m=g.s.M;m[7]=Y+3.42*g.u;g.s.y=Y+1.75+3.42*g.u;g.b.bot=Y+3.42*g.u;g.b.off=g.u>.55;if(Math.random()<dt*30)W.fx.sparks([rand(-4,4),Y+3.5,g.z],3,{c:[14,7,2]});} }
   if(W.dark>.05){ const f=.5+.5*Math.sin(W.time*3.1);for(const z of[ZC+4,ZC+14,ZC+24]){W.E.light(-12.6,Y+3.6,z,[1,.08,.04],46*f*W.dark,14);W.fx.line([-13.4,Y+3.7,z-.3],[-13.4,Y+3.7,z+.3],.09,[8*f*W.dark,.5*f,.2*f]);W.E.light(12.6,Y+3.6,z+5,[1,.08,.04],46*(1-f)*W.dark,14);W.fx.line([13.4,Y+3.7,z+4.7],[13.4,Y+3.7,z+5.3],.09,[8*(1-f)*W.dark,.5*(1-f),.2*(1-f)]);} const a=Math.round((P[2]-ZC)/6)*6+ZC;for(const x of[-4.9,4.9])W.E.light(x,Y+1.7,a,[.2,.65,1],9*W.dark,7); }
   // rain blown in through the holes
   for(const q of G.p){ if(q.st<2||q.y>Y+1||Math.abs(q.z-P[2])>18)continue; if(Math.random()<dt*26){const s=-Math.sign(q.x);W.fx.sparks([q.x,q.y+rand(1,q.h),q.z+rand(-1.3,1.3)],2,{c:[.5,.6,.75],v:[2,5],d:[s,-.6,.2],sp:.35,life:[.5,.9],r:.006,cool:0});} } }); } };
// ---- the roof
export const roof={ bundles:['avenue','ship'],bed:{wind:.6,war:.3}, build(W){ const E=W.E;towerMeshes();E.pools.statics=[];const l=new Lay(),z0=ROOF-15,z1=ROOF+15,r=rng(5),G=new Glass(W);
  const L=W.level=new Level({x0:-14.4,x1:14.4,z0:z0+.6,z1:z1-.6,y:Y});L.cam={x0:-24,x1:24,z0:z0-9,z1:z1+9};L.edge={x0:-15.1,x1:15.1,z0:z0-.1,z1:z1+.1};L.open=true;
  for(let i=0;i<10;i++){const q=-13.5+i*3;if(i!==4&&i!==5&&i!==8)l.put('w_para',mul3(T(15,Y,ROOF+q),RY(90)));if(i!==2&&i!==6&&i!==7)l.put('w_para',mul3(T(-15,Y,ROOF+q),RY(-90)));l.put('w_para',T(q,Y,z1));l.put('w_para',mul3(T(q,Y,z0),RY(180)));}
  const ac=[[-9.6,ROOF-6.5],[9.8,ROOF-4],[-10,ROOF+7],[9.2,ROOF+8.5]];for(const [x,z] of ac)l.put('w_ac',mul3(T(x,Y,z),RY(90*(r()*4|0))));l.put('w_house',T(0,Y,z0+2.3));for(const [x,z] of[[-13.6,z1-1.4],[13.6,z0+1.4]]){l.put('w_mast',T(x,Y,z));l.put('w_red',T(x,Y+9.1,z),{heat:1});} for(let i=0;i<12;i++){const a=i/12*6.2832;l.put('w_pad',T(Math.sin(a)*6.6,Y+.02,ROOF+1+Math.cos(a)*6.6),{heat:1.4});} l.put('w_body',T(0,Y-.2,ROOF));
  skyline(l,0,ROOF,58,-1,62); W.L=E.pools.addStatics(l.done(),{lod:5,minPx:260});for(const s of W.L)if(/^t\d|w_body/.test(s.name))s.min=1e4; for(const s of W.L){if(s.name==='w_ac'||s.name==='w_house'){const b=L.addMesh(s.name,s.M,{});if(s.name==='w_ac')b.top=Y+1.62;}else if(s.name==='w_mast')L.addMesh(s.name,s.M,{post:.2});} L.grid();
  G.build();G.m.visible=false; E.setRoad({w:30,l:30,z:ROOF,y:Y,lanes:false,pad:[0,ROOF+1]});E.setLook(LOOKS.roof);common(W,G,null);W.wet=1;W.wind=[2.6,.2,-1.4];W.fx.clear();W.fx.dustC=null;W.power=1; const red=W.L.filter(s=>s.name==='w_red');W.ticks.push(()=>{const f=Math.max(0,Math.sin(W.time*2.4))**3;for(const s of red){s.heat=.1+f;W.E.light(s.x,s.y,s.z,[1,.08,.05],60*f,16);} for(let i=0;i<4;i++){const a=i/4*6.2832+.4;W.E.light(Math.sin(a)*6.6,Y+.5,ROOF+1+Math.cos(a)*6.6,[.15,.75,1],7,6);}}); } };
