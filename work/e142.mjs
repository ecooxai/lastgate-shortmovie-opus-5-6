import R from './ed.mjs';
R('core/render.h',[['if(r2>.42f||uy>.74f)','if(r2>.16f||uy>.52f)'],['sat((1.02f+.16f*n-fsqrt(r2))*3.6f),wt=sat((1.0f+.10f*n-uy)*4.2f)','sat((.90f+.22f*n-fsqrt(r2))*2.4f),wt=sat((.93f+.16f*n-uy)*2.8f)']]);
R('js/fx.mjs',[['detail:.5+(o.R<6?.45:0),detScale:(1.5+','detail:.85+(o.R<6?.15:0),detScale:(1.7+']]);
R('js/shots.mjs',[['dustRing({t:26.6,p:[0,0,14],R:19,sy:.55,sigma:.15','dustRing({t:26.6,p:[0,0,14],R:19,sy:.55,sigma:.065']]);
R('js/shots2.mjs',[['R:19,sy:.55,sigma:.10','R:19,sy:.55,sigma:.06'],['R:5,sy:.7,sigma:.35,life:1.8','R:5,sy:.7,sigma:.20,life:1.8']]);
R('js/shots3.mjs',[['fire([x,y,z],q,tt,i+5,1.8)','fire([x,y,z],q,tt,i+5,1.1).map(v=>({...v,tcol:1.35}))']]);
R('js/shots4.mjs',[
['...fires(tt),...dustRing({t:Tf,p:footL','...fires(tt),...(tt>93.4?fire(xp(robotInst(G42(tt)).J.FL,[.2,-1.6,.3]),1.0,tt,9,.7):[]),...dustRing({t:Tf,p:footL'],
['...fires(tt-137),...dustRing({t:TH,p:[.5,0,Z4-10.6],R:7,sy:.35,sigma:.5,life:2,seed:4,rate:1.5},tt)','...fires(tt-137),...dustRing({t:230.7,p:footL,R:9,sy:.6,sigma:.45,life:2.6,seed:4,rate:1.3},tt),...dustRing({t:TH,p:[.5,0,Z4-10.6],R:7,sy:.35,sigma:.5,life:2.6,seed:4,rate:1.05},tt)'],
['...(tt<97.4?dustRing({t:94.2,p:[.4,0,Z4-10.6],R:5,sy:.5,sigma:.35,life:3.2,seed:6},tt):[])','...fire(xp(J.FL,[.2,-1.6,.3]),1.0,tt,9,.7),...(tt<97.4?dustRing({t:94.2,p:[.4,0,Z4-10.6],R:7,sy:.42,sigma:.5,life:3.2,seed:4,rate:1.0},tt):[])'],
['M:mul3(T(-.86-.42*kq,.04*Math.abs(Math.sin(ks*6.283)),Z4-12.5-4.1*kq),RY(178))','M:mul3(T(2.3,.04*Math.abs(Math.sin(ks*6.283)),Z4-13.6-4.1*(kq-1)),RY(178))'],
['R:17,sy:.5,sigma:.75,life:3,seed:14},tt)]','R:15,sy:.5,sigma:.6,life:3,seed:14},tt)]'],
['...dustRing({t:112.0,p:[14,-2,Z4+158]','...fires(tt),...dustRing({t:112.0,p:[14,-2,Z4+158]'],
]);
R('js/shots6.mjs',[['R:62,n:20,h:.8,sigma:1.6','R:62,n:20,h:.8,sigma:.7'],['R:110,sy:.45,sigma:1.0,life:5','R:100,sy:.36,sigma:.34,life:5'],['vols:tt=>tt<TB?[]:[','vols:tt=>tt<TB?dustRing({t:TK+.05,p:[8,-2,Z4+146],R:100,sy:.36,sigma:.2,life:5,seed:63,rate:.8,alb:[.62,.54,.46]},tt):[']]);
R('js/shots5.mjs',[['nf([0,-20,Z6],[240,92,32],6),nf([0,30,Z6],[200,80,30],6)],rain:0,embers:1,sp:contact(C57,F57,136.2,141)','...(t>140.4?[nf(add(o,[2.4,1.4,3.2]),mul([90,84,86],ss(140.4,140.6,t)),.5)]:[]),nf([0,-20,Z6],[240,92,32],6),nf([0,30,Z6],[200,80,30],6)],rain:0,embers:1,sp:contact(C57,F57,136.2,141)']]);
