// my sculpt check: three expressions, front and three-quarter
import {Engine} from './engine.mjs'; import {look,png,studio} from './view.mjs'; import * as Hh from './hero.mjs'; import {headSdf} from './head.mjs'; import {mesh} from './sdf.mjs'; import {T,I,S,mul3} from './m.mjs'; import {B} from './geo.mjs';
const E=new Engine({persistMB:500}); const W=420,H=560; E.initFilm(W,H,1); const id={};
for(const xp of[0,1,2]){const f=headSdf([.66,.5,.8][xp],2,1,xp);id['f'+xp]=E.addMesh(mesh(f,[-.105,-.150,-.120],[.105,.118,.112],.0017,{curv:.0016,ao:.006,mat:Hh.lipMatX(xp)}));id['b'+xp]=E.addMesh(Hh.browMesh(f,1200,1.1,xp));if(xp)id['t'+xp]=E.addMesh(Hh.teethMesh(xp));}
id.sph=E.addMesh(new B().lathe(Array.from({length:25},(_,i)=>[Math.sin(i/24*Math.PI),-Math.cos(i/24*Math.PI)]),40,0).done());E.buildPending();
E.materials([{...Hh.faceMats[0],bump:1.5,p:[1,.08]},Hh.faceMats[1],Hh.faceMats[2],...Hh.eyeMat,...Hh.hairMat,{type:0,base:[.5,.455,.375],rough:.22,spec:.05}]);studio(E,1.5);
for(const xp of[0,1,2])for(const c of'fq'){const ins=[{mesh:id['f'+xp],mat:0,m0:I(),cus:[0,0,0,.42]},{mesh:id['b'+xp],mat:4,m0:I()},...[-1,1].map(s=>({mesh:id.sph,mat:3,m0:mul3(T(s*Hh.EY[0],Hh.EY[1],Hh.EY[2]),S(Hh.ER)),seed:5}))];if(xp)ins.push({mesh:id['t'+xp],mat:5,m0:I()});
const cam=look({f:[.02,0,.8],q:[-.46,.03,.62]}[c],[0,-.012,0]);E.setCam({a:cam,b:cam,prev:cam,next:cam,tany:.18,aspect:W/H,aper:0,focus:.4});E.x.frame_reset();E.setInsts(ins);E.render(0,6,1);E.denoise(0,[]);png(E.grade({exposure:1.5}),W,H,`out/vx_${xp}${c}.png`);}E.close();
