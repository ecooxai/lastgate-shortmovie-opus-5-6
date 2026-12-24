import R from './ed.mjs';
R('js/fx.mjs',[["const h=k*k;let sr=(b.r||.012)*sz;if(P.cam)","if(b.add){const U=b.add(ts);for(let q=0;q<3;q++){p[q]+=U[q]*a;p2[q]+=U[q]*(a+dt*(b.len||1));}}const h=k*k;let sr=(b.r||.012)*sz;if(P.cam)"]]);
R('js/shots2.mjs',[["{t:50.86,dur:.42,n:1500,","{t:50.86,dur:.42,n:1500,add:tt=>mul(sub(org(s.H(tt+.02).root),org(s.H(tt).root)),50),"]]);
R('js/shots3.mjs',[["cape(s,s.H,{wind:t=>[1,7,0],seed:2});s.T=76.0;","cape(s,s.H,{wind:t=>[1,7,0],seed:2});s.cA=s.cape;/* in the close-up the air pulls the cape back off the shoulders, clear of the face */cape(s,s.H,{wind:t=>{const c=heroInst(s.H(t)).J.chest;return mul(norm(xv(c,[.45,-.55,-1])),17);},seed:2});s.cB=s.cape;s.cape=s.cA;s.T=76.0;"],
["const FC=t>75.56&&t<76.44;","const FC=t>75.56&&t<76.44;s.cape=FC?s.cB:s.cA;"]]);
