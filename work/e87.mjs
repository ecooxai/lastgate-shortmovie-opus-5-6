import fs from 'fs';import R from './ed.mjs';
let s=fs.readFileSync('core/render.h','utf8');const n=s.length;s=s.replace(/    if\(b==0&&\(I->flags&128\)\)\{[^\n]*\n/,'');if(s.length===n)throw 1;fs.writeFileSync('core/render.h',s);
R('core/render.h',[["aE+=s.emis*att; aN+=s.N;","if(I->flags&128){ float e=1-fabs_(dot(s.N,d)); s.emis+=v3(G.rim)*(e*e*sstep(.25f,.95f,e)*(.30f+.70f*sat(s.N.y*.6f+.55f))); } /* a thin edge of light on the soldier only */ aE+=s.emis*att; aN+=s.N;"]]);
