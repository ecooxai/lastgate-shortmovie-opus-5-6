import R from './ed.mjs'; import fs from 'fs';
let s=fs.readFileSync('js/shots.mjs','utf8');let L=s.split('\n');const c0=(s.match(/26\.56/g)||[]).length;
s=s.replaceAll('26.56','26.40').replaceAll('[26.25,{...beamPose','[26.10,{...beamPose').replaceAll('[26.68,{...beamPose','[26.52,{...beamPose');fs.writeFileSync('js/shots.mjs',s);console.log('26.56 x',c0);
R('js/shots.mjs',[["dur:.12,n:4200,p:[0,","dur:.16,n:7000,p:[0,"]]);
R('js/shots3.mjs',[["const out=ss(83.74,84.35,t)","const out=ss(83.86,84.42,t)"],["p=add(p,[.10*n1(t*2,k),.10*n1(t*2.3,k+60),0]);","p=add(p,[.10*n1(t*2,k),.10*n1(t*2.3,k+60),0]);if(t<83.86)continue;"],
["-.32-.4*st-.10*f","-.32-.4*st-.36*f"],[".32+.4*st-.40*f*(1-st)",".32+.4*st-.72*f*(1-st)"],
["ex:[...set,...sh,{mesh:'h_hilt',mat:'hero',M:mul3(T(-.4,DY+.05,Z39-.2),RY(40)),cus:[.4,0,0,0],seed:2}","ex:[...set,...sh,...(t<83.86?sword(s.L.SW,{e:1.4+4*ss(83.72,83.86,t),SH}):[{mesh:'h_hilt',mat:'hero',M:mul3(T(-.4,DY+.05,Z39-.2),RY(40)),cus:[.4,0,0,0],seed:2}])"],
["rain:0,sp:[{t:85.10,dur:.12,n:1600,p:core","rain:0,flash:t>83.86&&t<83.95?mul([.35,.55,.8],(1-(t-83.86)/.09)**2):[0,0,0],sp:[{t:83.76,dur:.10,n:260,p:s.L.C,d:[0,.4,-.4],sp:1.6,v:[1,6],life:[.1,.4],c:[8,20,40],r:.005,seed:18,spread:.4},{t:83.86,dur:.06,n:1300,p:s.L.C,d:[0,.5,-.4],sp:2.4,v:[2,14],life:[.2,.7],c:[8,20,40],r:.006,seed:19,spread:.5},{t:85.10,dur:.12,n:1600,p:core"]]);
R('js/shots2.mjs',[["{t:50.86,dur:.08,n:420,p:tt=>org(heroInst(s.H(tt)).J.chest)","{t:50.86,dur:.42,n:1500,p:tt=>add(org(heroInst(s.H(tt)).J.chest),[0,.45,0])"]]);
R('js/shots4.mjs',[["nf([-3.4,3.4,Z4+17.6],[64,72,92],.8)","nf([-3.4,3.4,Z4+17.6],[44,50,64],.8)"]]);
