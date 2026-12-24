import R from './ed.mjs';
R('js/shots.mjs',[['dustRing({t:fT,p:[0,0,11],R:18,sy:.9,sigma:2.1,life:3,seed:17,rate:1.25},tt)','dustRing({t:fT,p:[0,0,13],R:12.5,sy:.75,sigma:1.0,life:3,seed:17,rate:1.15},tt)'],
['dustRing({t:fT+.03,p:[0,0,6],R:24,sy:.30,sigma:2.8,life:2.4,seed:18,rate:1.9},tt)','dustRing({t:fT+.03,p:[0,0,9],R:9.5,sy:.30,sigma:.5,life:2.4,seed:18,rate:1.6},tt)']]);
R('work/extend.mjs',[['lim((v*dip+gr*(c?1.06:.94))*.90,gr||(T>103.45&&T<104.1),T>103.45&&T<104.1?.74:1)','lim((v*dip+gr*(c?1.06:.94))*.90,gr||(T>103.45&&T<104.1)||(T>125.6&&T<126.3),T>103.45&&T<104.1?.74:T>125.6&&T<126.3?.84:1)']]);
