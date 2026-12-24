import fs from 'fs';import R from './ed.mjs';
R('js/shots5.mjs',[["p:[-11,75,Z5-5],R:5.5,n:9,s:2.6,life:2.0,hot:.7,seed:14,e:2.2,tcol:1.3,sigma:1.6}","p:[-10,75,Z5-6],R:8.5,n:9,s:2.6,life:2.2,hot:.8,seed:14,e:3.0,tcol:1.35,sigma:1.7}"],
["p:[-14,75,Z5-2],R:13,n:14,sigma:.55,life:2.4,seed:10}","p:[-13,75,Z5-3],R:15,n:20,sigma:.85,life:2.6,seed:10}"]]);
let L=fs.readFileSync('js/shots5.mjs','utf8').split('\n');const i=L.findIndex(l=>l.includes("add_('55_swing'"));let j=i;while(!/vols:/.test(L[j]))j++;const m=L[j].match(/vols:(\(\)=>\[\]|tt=>\[)/);console.log(j-i,m&&m[0]);
const add="...impact({t:HT5,p:[-2,66,Z5-7],R:13,n:16,sigma:.42,life:3.2,seed:10},tt)";
if(m[1]==='()=>[]')L[j]=L[j].replace(m[0],`vols:tt=>[${add}]`);else L[j]=L[j].replace(m[0],m[0]+add+',');fs.writeFileSync('js/shots5.mjs',L.join('\n'));
R('js/shots4.mjs',[["e:mul([80,125,200],4+7*u),range:6","e:mul([80,125,200],7+20*u),range:6"],["e:mul([210,150,110],3+5*u),range:6","e:mul([210,150,110],3+9*u),range:6"]]);
R('js/shots6.mjs',[["e:mul([190,140,95],ss(175.5,175.9,t)),range:4","e:mul([330,240,160],ss(175.5,175.9,t)),range:5"],["e:mul([190,130,80],ss(175.5,175.9,t)),range:4","e:mul([330,225,140],ss(175.5,175.9,t)),range:5"]]);
