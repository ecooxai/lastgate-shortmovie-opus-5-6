import fs from 'fs';import R from './ed.mjs';
R('js/head.mjs',[["-.60*S(f,.12,.21)*(1-S(f,.47,.72))","-.60*S(f,.12,.21)*(1-S(f,.20,.74))+.022*Math.sin(a*23+.7)*S(f,.2,.4)"],["c<2200;c++","c<3800;c++"],["v=1+.012+.085*e*e-","v=1+.012+.125*e*e-"],["if(h2(c,33)<edge*.55)continue;","if(h2(c,33)<edge*.62)continue;"]]);
fs.writeFileSync('js/head.mjs',fs.readFileSync('js/head.mjs','utf8').replaceAll("'v65_'","'v66_'"));
R('js/shots6.mjs',[["p:add(hd,[.75,.35,.15]),r:.14,e:[105,62,33],range:2.5","p:add(hd,[.75,.35,.02]),r:.14,e:[132,78,42],range:1.15"]]);
