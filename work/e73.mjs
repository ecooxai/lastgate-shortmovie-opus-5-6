import fs from 'fs';import R from './ed.mjs';
R('core/mat.h',[["mix(v3(1),v3(.66f,.56f,.52f),sat(hl)*.55f)","mix(v3(1),v3(.74f,.63f,.58f),sat(hl)*.22f)"],["fmax_(jl*(1-lp),ms),side)","fmax_(jl*(1-lp),ms),side*.35f)"]]);
R('js/head.mjs',[["-ell(ax-.0605,y+.0540,z-.0400,.0095,.0170,.0200),.030)","-ell(ax-.0625,y+.0550,z-.0390,.0095,.0170,.0200),.036)"]]);
fs.writeFileSync('js/head.mjs',fs.readFileSync('js/head.mjs','utf8').replaceAll("'v61_'","'v62_'"));
