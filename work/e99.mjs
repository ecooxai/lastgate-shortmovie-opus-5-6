import R from './ed.mjs';
R('js/robotrig.mjs',[[" if(p.leak){const K="," loose(put,p,ch,pel,J);\n if(p.leak){const K="],
["function piston(put,a,b,r=1){",`// loose things on a big machine: torn hoses that always hang straight down and swing late, hip plates that rattle on their pins
function loose(put,p,ch,pel,J){ const t=globalThis.filmT||0,sd=p.seed||(((Math.round(p.root[3]*7+p.root[11]*3)%17)+17)%17); if(p.titan)return; const sy=Math.hypot(p.root[1],p.root[5],p.root[9])||1;
 const hose=(a,L,ph,r=.30,n=5)=>{let q=a;for(let k=0;k<n;k++){const g=(k+1)/n,w=1.9+.23*((ph*3)%5);const d=norm([(.10+.30*g)*Math.sin(t*w+ph-g*1.3)+.07*Math.sin(t*5.3+ph*2),-1,(.08+.24*g)*Math.sin(t*w*.83+ph*1.7-g*1.1)]);const l=L*sy/n;put('pistB',mm(aimY(q,d,[0,0,1]),S(r*sy,l*1.12/1.6,r*sy)));q=add(q,mul(d,l));}};
 hose(xp(ch,[1.35,.35,1.05]),2.3,sd+1,.34);hose(xp(ch,[-.95,.30,1.15]),1.6,sd+2.2,.26);hose(xp(ch,[-1.7,.7,-1.2]),3.0,sd+3.1,.36);hose(xp(pel,[1.0,-.55,-.85]),1.7,sd+4.4,.28);
 if(J.FL)hose(xp(J.FL,[-.3,-.8,-.75]),1.9,sd+5.2,.28);if(J.FR)hose(xp(J.FR,[.3,-1.0,-.75]),1.5,sd+6.7,.26);
 for(const s of[-1,1])for(const z of[.95,-.95]){const a=9*Math.sin(t*6.1+s+sd+z)*Math.exp(-2*((t*.9+s*.2+sd*.13)%1))+4*Math.sin(t*2.3+sd+s);put('petal',mul3(pel,T(s*1.05,-.25,z),RY(z>0?0:180),RX(-168+a),S(.62,.80,.8)));}
}
function piston(put,a,b,r=1){`]]);
R('js/film_core.mjs',[["const flat=(s,t)=>{const o=s.f(s,t);","const flat=(s,t)=>{globalThis.filmT=t;const o=s.f(s,t);"]]);
