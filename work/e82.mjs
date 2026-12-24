import fs from 'fs';import R from './ed.mjs';
R('js/head.mjs',[["d=smax(d,-ell(ax-.0650,y+.0550,z-.0390,.0095,.0170,.0200),.036);",""]]);
fs.writeFileSync('js/head.mjs',fs.readFileSync('js/head.mjs','utf8').replaceAll("'v63_'","'v64_'"));
