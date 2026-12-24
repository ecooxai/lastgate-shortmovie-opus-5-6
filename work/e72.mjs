import fs from 'fs';import R from './ed.mjs';
R('js/shots4.mjs',[["p:add(s.P(105.4),[1.0,-.9,1.3]),puffs:1,vary:1,n:34,R:3.6,s:.55,k:9,up:1.1,life:2.4,sigma:1.7","p:add(s.P(105.4),[1.5,-1.5,2.9]),puffs:1,vary:1,n:38,R:3.3,s:.75,k:9,up:1.0,life:2.4,sigma:2.0"],
["p:add(s.P(105.4),[.8,-2.9,1.2]),puffs:1,vary:1,n:30,R:3.4,s:.80,k:6,up:.5","p:add(s.P(105.4),[1.0,-3.6,1.6]),puffs:1,vary:1,n:30,R:3.6,s:.95,k:6,up:.35"]]);
R('js/shots5.mjs',[["p:[-7.5,76.5,Z5-7],R:8.5,n:9,s:2.6,life:2.2,hot:.8,seed:14,e:3.0,tcol:1.35,sigma:1.7}","p:[-10.5,76,Z5-5],R:7.5,n:9,s:2.6,life:2.2,hot:.8,seed:14,e:3.4,tcol:1.35,sigma:1.9,rate:1.8}"],
["p:[-13,75,Z5-3],R:15,n:20,sigma:.85,life:2.6,seed:10}","p:[-11,74,Z5-4.5],R:10,n:26,h:1.5,sigma:1.7,alb:[.37,.31,.26],life:2.6,seed:10}"],
["p:[-4,69,Z5-7],R:15,n:20,sigma:.75,life:3.4,seed:10}","p:[-4,70,Z5-6],R:14,n:26,h:1.5,sigma:.85,alb:[.37,.31,.26],life:3.4,seed:10}"]]);
R('js/shots3.mjs',[["T(0,0,-.21*rs)","T(0,0,-.38*rs)"],["T(0,0,-.21*re)","T(0,0,-.38*re)"]]);
R('js/edit.mjs',[["EDIT.push({name:'12b_fall'","EDIT.push({name:'12b_fall'"]]);
let s=fs.readFileSync('js/shots6.mjs','utf8');s=s.replace(/(export const EDIT6=.*)/,"$1\n// the smile runs .9 s longer than its old slot\nEDIT6.push({name:'69_alive',a:224,b:228.5,k:[[224,172.8],[226.0,174.8],[227.45,175.35],[228.5,176.4]]});");fs.writeFileSync('js/shots6.mjs',s);
R('tools/playlist.mjs',[["[84.98,180,0]]","[84.98,172.8,0],[224,228.5,6],[176.4,180,0]]"]]);
R('work/extend.mjs',[["[90.10,.45,.14]]","[90.10,.45,.14],[180.45,.90,.30]]"],["*(T>g1?Math.exp(-(T-g1)*70):1)","*(T>g1-.12?Math.exp(-(T-g1+.12)*34):1)"],["(film 27.0, 28.3, 84.7)","(film 27.0, 28.3, 84.7) and by two at 175"]]);
