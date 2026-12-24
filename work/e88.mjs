import fs from 'fs';import R from './ed.mjs';
R('js/film_core.mjs',[["if(o.rim)for(const q of L)q.flags","if(o.rim)for(const q of L)if(q.mat===Wd.off.hero)q.flags"]]);
R('js/shots4.mjs',[["rim:mul([.9,1.35,2.1],1+.8*u)","rim:mul([2.2,3.2,4.9],1+1.2*u)"]]);
R('js/shots5.mjs',[["rim:[1.0,1.5,2.3]","rim:[2.0,3.0,4.6]"],["armL:{sh:[-60+30*Math.sin(u*11),0,80],el:20,","armL:{sh:[-60+30*Math.sin(u*11)+34*wh(u),0,80-46*wh(u)],el:24+84*Math.max(0,wh(u)),"],["armR:{sh:[-40-30*Math.sin(u*11),0,84],el:20,","armR:{sh:[-40-30*Math.sin(u*11)-22*wh(u),0,84-30*wh(u)],el:24+62*Math.max(0,wh(u)),"]]);
R('js/shots6.mjs',[["rim:[.75,.58,.40]","rim:[.85,.64,.42]"]]);
// the hairline: fewer, shorter, uneven clumps in the last few millimetres, and a rounder corner over the brow
R('js/head.mjs',[["const part=.026;const NC=1300,NS=20;for(let c=0;c<NC;c++){const a=(h2(c,1)*2-1)*Math.PI,v=Math.pow(h2(c,2),.62)*(1+.045*(h2(c,31)-.60)+.028*vn(a*7,3,5));","const part=.026;const NC=1300,NS=20;for(let c=0;c<NC;c++){const a=(h2(c,1)*2-1)*Math.PI,v=Math.pow(h2(c,2),.62)*(1+.070*(h2(c,31)-.62)+.040*vn(a*7,3,5)+.026*vn(a*19,8,2));const edge=cl((v-.90)/.10,0,1)*cl((cos(a)+.05)/.2,0,1);if(h2(c,33)<edge*.55)continue;"],
["(1-top)*(1-.62*sb)+(.060","(1-top)*(1-.62*sb)*(1-.45*edge*h2(c,34))+(.060"],[".075*S(f,.60,.74)*(1-S(f,.84,.97))",".062*S(f,.52,.80)*(1-S(f,.82,.99))"]]);
fs.writeFileSync('js/head.mjs',fs.readFileSync('js/head.mjs','utf8').replaceAll("'v64_'","'v65_'"));
