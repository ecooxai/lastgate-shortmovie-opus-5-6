// fast sculpt check: coarse head, three views in one sheet
import {Engine} from './engine.mjs'; import {look,png,studio} from './view.mjs'; import * as Hh from './hero.mjs'; import {headSdf} from './head.mjs'; import {mesh} from './sdf.mjs'; import {T,I,S,mul3} from './m.mjs'; import {B} from './geo.mjs';
const E=new Engine({persistMB:500}); const W=460,H=600; E.initFilm(W,H,1); const op=+(process.argv[2]||.66); const f=headSdf(op); const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const full=mesh(f,[-.100,-.150,-.120],[.100,.118,.112],.0017,{curv:.0016,ao:.006,mat:Hh.lipMat});
const id={full:E.addMesh(full),brow:E.addMesh(Hh.browMesh(f))}; id.sph=E.addMesh(new B().lathe(Array.from({length:25},(_,i)=>[Math.sin(i/24*Math.PI),-Math.cos(i/24*Math.PI)]),40,0).done()); E.buildPending(); E.materials([...Hh.faceMats,...Hh.eyeMat,...Hh.hairMat]); studio(E,1.5);
const ins=[{mesh:id.full,mat:0,m0:I()},{mesh:id.brow,mat:4,m0:I()},...[-1,1].map(s=>({mesh:id.sph,mat:3,m0:mul3(T(s*Hh.EY[0],Hh.EY[1],Hh.EY[2]),S(Hh.ER)),seed:5}))];
const cams={f:[.02,.0,.80],q:[-.46,.03,.62],s:[.80,.0,.03]};for(const c of 'fqs'){const cam=look(cams[c],[0,-.012,.0]); E.setCam({a:cam,b:cam,prev:cam,next:cam,tany:.18,aspect:W/H,aper:0,focus:.4});E.x.frame_reset();E.setInsts(ins);E.render(0,6,1);E.denoise(0,[]);png(E.grade({exposure:1.5}),W,H,`out/vf_${c}.png`);} E.close();
