import {Engine} from './engine.mjs'; import fs from 'node:fs'; import {execFileSync} from 'node:child_process';
const E=new Engine(); const W=854,H=358; E.initFilm(W,H,2);
// box mesh
const box=()=>{const P=[],N=[],A=[],Ix=[];const f=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(const n of f){const u=n[1]?[1,0,0]:[0,1,0],v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];const b=P.length/3;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){for(let k=0;k<3;k++)P.push(.5*(n[k]+a*u[k]+c*v[k]));N.push(...n);A.push(0,0);}Ix.push(b,b+1,b+2,b,b+2,b+3);}return{pos:new Float32Array(P),nrm:new Float32Array(N),attr:new Float32Array(A),idx:new Uint32Array(Ix)};};
const b=E.addMesh(box());E.buildPending();
E.materials([{type:4,base:[.05,.05,.052],base2:[.035,.034,.033]},{type:1,base:[.12,.13,.14],base2:[.2,.2,.19],metal:.6,rough:.45,dirt:.8,wear:.5},{type:3,base:[.32,.31,.29],base2:[.22,.21,.2],dirt:.8},{type:8,emis:[30,60,90],flags:1}]);
E.setSky({zen:[.02,.03,.045],hor:[.10,.10,.11],cloudLit:[.13,.15,.18],cloudDark:[.02,.025,.034],sunDir:[.3,.12,.95],sunCol:[.5,.25,.1],glow:[.6,.22,.06],glowAz:0,glowW:.7,cover:.8,seed:3,sunTight:200,scale:1,bolt:0,boltAz:0,gnd:[.01,.01,.01],haze:.7});
E.setGlob({time:1,wet:1,fogDens:.006,fogH:40,fogY:0,fogG:.55,fogCol:[1,1,1],amb:[.05,.055,.065],puddle:.012,rain:1,maxFog:400,fogNoise:.6,sunVis:1,clampI:12});
const M=(x,y,z,sx,sy,sz)=>[sx,0,0,x,0,sy,0,y,0,0,sz,z]; const ins=[{mesh:b,mat:0,m0:M(0,-.5,0,400,1,800)}]; for(let i=0;i<40;i++){const s=i%2?1:-1,h=15+((i*37)%30);ins.push({mesh:b,mat:2,seed:i,m0:M(s*(18+(i%3)),h/2,-20+i*8,12,h,14)});} for(let i=0;i<300;i++)ins.push({mesh:b,mat:1,seed:i,m0:M(((i*71)%200)/10-10,.4,((i*131)%700)/10,.8,.8,.8)}); ins.push({mesh:b,mat:3,flags:2,m0:M(-1,2,12,.06,2.5,.06)});
const cam={pos:[0,1.7,-4],R:[1,0,0,0,1,0,0,0,1]};
E.setCam({a:cam,b:cam,prev:cam,next:cam,tany:.35,aspect:W/H,aper:.02,focus:14}); E.setInsts(ins); E.setLights([{type:1,p:[-1,.8,12],p1:[-1,3.2,12],r:.04,e:[30*3,60*3,90*3]},{type:0,p:[7,3,30],r:.8,e:[60,22,5]},{type:3,p:[.3,.12,.95],r:.03,e:[.8,.4,.2]}]); E.setVols([]);E.setParts(null,0);
for(const spp of [4,16]){ let t=performance.now(); E.render(0,spp,1); const a=performance.now()-t; t=performance.now(); E.denoise(0,[]); const o=E.grade({exposure:2.2}); console.log(spp,'render ms',a|0,'post ms',performance.now()-t|0); fs.writeFileSync('/tmp/o.rgb',o); execFileSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',W+'x'+H,'-i','/tmp/o.rgb',`out/t${spp}.png`]); }
E.close();
