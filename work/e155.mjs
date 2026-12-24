import R from './ed.mjs'; import fs from 'fs';
R('js/shots4.mjs',[
["o=[...fire(add(p,[0,-.1,0]),.6+.66*k,t,9,.17)","hot=a=>a.map(v=>({...v,tcol:1.16,sigma:v.sigma*1.9,sy:1.05})),o=[...hot(fire(add(p,[0,-.1,0]),.6+.66*k,t,9,.16))"],
["...(k>1.5?fire(add(J.kneeL,[0,.3,-.8]),(.55+.3*k)*(.25+.75*ss(1.5,2.2,k)),t,12,.13)","...(k>1.5?hot(fire(add(J.kneeL,[0,.3,-.8]),(.55+.3*k)*(.25+.75*ss(1.5,2.2,k)),t,12,.13))"]]);
R('js/hero.mjs',[["lidLo(ex,q,open)+.40*SMI(xp)","lidLo(ex,q,open)+.21*SMI(xp)"]]);
R('js/shots6.mjs',[["r:.25,e:[13,14,17.5],range:3","r:.14,e:[10,10.8,13.5],range:3"],["[174.46,.92,'s'],[174.95,.88],[175.35,.80,'s'],[176.4,.80]","[174.46,1,'s'],[174.95,1],[175.35,.92,'s'],[176.4,.92]"]]);
for(const f of ['js/head.mjs']){const s=fs.readFileSync(f,'utf8');fs.writeFileSync(f,s.replaceAll('v68_','v69_'));}
