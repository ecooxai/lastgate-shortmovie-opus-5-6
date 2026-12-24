import R from './ed.mjs';
R('js/shots3.mjs',[
["const a=Math.exp(-(((u+.10)/.09)**2))*B;ls+=a;le+=a;}else{const a=Math.min(1,u/.035)*Math.exp(-u*6.5)*B;","const a=Math.exp(-(((u+.13)/.10)**2))*B*1.35;ls+=a;le+=a;}else{const a=Math.min(1,u/.045)*Math.exp(-u*5.0)*B*1.45;"],
["P.legR={...P.legR,p:[P.legR.p[0]-.03*r,P.legR.p[1],P.legR.p[2]-.16*r]};};","P.legR={...P.legR,p:[P.legR.p[0]-.05*r,P.legR.p[1]+.10*Math.max(0,r)*Math.exp(-r*1.4),P.legR.p[2]-.24*r]};P.legL={...P.legL,p:[P.legL.p[0]+.03*r,P.legL.p[1],P.legL.p[2]+.06*l-.05*r]};};"]]);
R('js/shots6.mjs',[["p:add(org(HM),[-.30,.34,-.20]),r:.10,e:[9,9.2,10],range:.8","p:add(org(HM),[-.30,.34,-.20]),r:.10,e:[30,30,32],range:.9"],["RY(-20+7*tw),RZ(8+6*tw*Math.sin(t*60)),RX(-78+5*tw)","RY(-20+13*tw),RZ(8+7*tw*Math.sin(t*46)),RX(-78+10*tw)"]]);
