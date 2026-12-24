import R from './ed.mjs';
R('core/mat.h',[["float heroPos[3]; float pad[8];","float heroPos[3]; float rim[3]; float pad[5];"]]);
R('core/render.h',[["    if(maxc(s.emis)>0&&(sharp||!(m->flags&1))) L+=th*s.emis;","    if(b==0&&(I->flags&128)){ float e=1-fabs_(dot(s.N,V)); L+=th*v3(G.rim)*(e*e*sstep(.25f,.95f,e)*(.30f+.70f*sat(s.N.y*.6f+.55f))); } // a thin edge of light on the soldier only\n    if(maxc(s.emis)>0&&(sharp||!(m->flags&1))) L+=th*s.emis;"]]);
R('js/engine.mjs',[["['heroPos',3]]","['heroPos',3],['rim',3]]"]]);
R('js/film_core.mjs',[["if(o.rim&&o.hero&&o.cam){","if(0){"],["if(o.robot){const h=robotInst(o.robot);","if(o.rim)for(const q of L)q.flags=(q.flags|0)|128; if(o.robot){const h=robotInst(o.robot);"],["m0:T(0,0,0),seed:1,flags:64}","m0:T(0,0,0),seed:1,flags:o.rim?192:64}"]]);
R('js/shots4.mjs',[["rim:mul([150,215,330],1+2.5*u)","rim:mul([.9,1.35,2.1],1+.8*u)"]]);
R('js/shots5.mjs',[["rim:[330,470,720]","rim:[1.0,1.5,2.3]"]]);
R('js/shots6.mjs',[["rim:mul([70,58,44],ss(173.5,174.5,t))","rim:[.75,.58,.40]"]]);
