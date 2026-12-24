import R from './ed.mjs';
R('js/robotrig.mjs',[
["put('paul',mul3(sh,T(s*.15,.35,0),RZ(s*(8+pr[0])),RX(pr[1]*.5)),0,s<0);","if(!(p.dmg&&side==='L'))put('paul',mul3(sh,T(s*.15,.35,0),RZ(s*(8+pr[0])),RX(pr[1]*.5)),0,s<0);else{put('core',mul3(sh,T(s*.55,.45,.1),RZ(-s*62),S(.62,.9,.62)),[.55+.35*Math.min(3,p.dmg)+.12*Math.sin((globalThis.filmT||0)*23),0,0,0]);for(let k=0;k<4;k++)put('petal',mul3(sh,T(s*(.25+.12*k),.55-.1*k,-.75+.5*k),RY(s*(40+37*k)),RX(-58-31*k),RZ(17*k*(k%2?1:-1)),S(.42+.09*(k%3))),[0,.8,0,0]);}"]]);
R('js/shots4.mjs',[
['RX,RY,RZ,S,xp,xv,org,','RX,RY,RZ,S,aimY,xp,xv,org,'],
[" const set=o=>["," // the harbour wheel: the one shape on this skyline that belongs to nobody else, a bite torn out of it\n const wheel=(()=>{const o=[],C=[-92,31,Z4+205],r=30,N=26;const bar=(a,b,w)=>{const d=sub(b,a),L=len(d);o.push({mesh:'r_pistB',mat:'sky',M:mm(aimY(a,d,[0,0,1]),S(w/.085,L/1.6,w/.085)),seed:o.length+800});};const pt=(i,q,z)=>{const a=(i+.4)/N*6.2832;return[C[0]+Math.cos(a)*q,C[1]+Math.sin(a)*q,C[2]+z];};const gone=i=>{const k=((i%N)+N)%N;return k>=3&&k<=6;};for(let i=0;i<N;i++){if(gone(i))continue;for(const z of[-1.6,1.6]){if(!gone(i+1))bar(pt(i,r,z),pt(i+1,r,z),.42);if(i%2===0)bar([C[0],C[1],C[2]+z*.6],pt(i,r,z),.20);}bar(pt(i,r,-1.6),pt(i,r,1.6),.22);if(i%2)o.push({mesh:'r_plate',mat:'sky',M:mul3(Tv(pt(i,r+1.6,0)),S(2.6,2.6,2.6)),seed:i+840});}bar(pt(3,r,0),add(pt(4,r*.92,0),[5,-9,0]),.40);for(const s of[-1,1])for(const z of[-3.5,3.5])bar([C[0]+s*15,-3,C[2]+z*1.6],[C[0],C[1],C[2]+z*.6],.75);bar([C[0],C[1],C[2]-3],[C[0],C[1],C[2]+3],1.5);return o;})();\n const set=o=>[...wheel,..."],
['[44,0,Z4+120,4]]; const fires','[44,0,Z4+120,4],[7.4,0,Z4+17,1.7],[-9.5,0,Z4+24,2.0]]; const fires'],
[" const Tf=94.2,Zc="," // what is left of its left shoulder: open metal that burns and trails smoke. it only gets worse\n const wound=(R,t,k)=>{const J=robotInst(R).J;if(!J.shoulderL)return[];const p=add(J.shoulderL,[.35*Math.sign(J.shoulderL[0]-J.chest[3]),.5,0]),o=[...fire(add(p,[0,-.1,0]),1.1+.45*k,t,9,.8)];const n=7;for(let i=0;i<n;i++){const u=((t*.55+i/n)%1+1)%1,a=u*2.6;o.push({p:[p[0]+.9*a+.35*Math.sin(i*2.1+a*2),p[1]+1.2+2.6*a,p[2]+1.1*a],r:[1,1,1].map(v=>v*(.55+.75*a)*(.75+.22*k)),var:i%4,rot:i*70+a*25,sigma:1.0*k/(.6+a),alb:[.10,.095,.09],emis:0,gain:ss(0,.12,u)*(1-u)**1.2,detail:.9,detScale:1.1,off:[i*3,-a*.8,a*.3]});}return o;};\n const Tf=94.2,Zc="],
['open:.3,core:1.1,eye:2.2};};','open:.3,core:1.1,eye:2.2,dmg:1};};'],
['(tt>93.4?fire(xp(robotInst(G42(tt)).J.FL,[.2,-1.6,.3]),1.0,tt,9,.7):[])','wound(G42(tt),tt,1)'],
['open:.4,core:1.5,eye:3.2,','open:.4,core:1.5,eye:3.2,dmg:t<TH?1.4:2,burn:t<TH?.15:.4,'],
['p:footL,R:9,sy:.6,sigma:.45,life:2.6,seed:4,rate:1.3},tt)','p:footL,R:9,sy:.26,sigma:.35,life:2.6,seed:4,rate:1.3},tt),...wound(G(tt),tt-137,tt<TH?1.3:2)'],
['return{...lim,root:mm(mul3(Tv(PV)','return{...lim,dmg:3,burn:.55,root:mm(mul3(Tv(PV)'],
['...fire(xp(J.FL,[.2,-1.6,.3]),1.0,tt,9,.7)','...wound(G43(tt),tt,2.4)'],
['R:15,sy:.5,sigma:.6,life:3,seed:14},tt)]','R:15,sy:.42,sigma:.42,life:3,seed:14,rate:.62},tt),...dustRing({t:98.56,p:[4,0,Z4-8],R:11,sy:.5,sigma:.28,life:3,seed:23,rate:.72},tt)]'],
['R:15,sy:.5,sigma:.22,life:3,seed:14},tt)]','R:15,sy:.5,sigma:.22,life:3,seed:14},tt),...dustRing({t:98.2,p:[-11,DK[1]-.6,DK[2]+3],R:9,sy:.30,sigma:.42,life:2.4,seed:15,rate:.9},tt)]'],
['p:[h.x,5,h.z],R:11,n:10','p:[h.x,2.5+((i*7)%5)*1.9,h.z],R:8+((i*5)%4)*2.9,n:10'],
['e:2.6,tcol:1.32,sigma:1.7,rate:1.2}','e:2.6,tcol:1.32,sigma:1.7,rate:.95+.12*((i*3)%5)}'],
["key([[95.4,Z4-18.4],[96.15,Z4-13.0,'l']","key([[95.4,Z4-20.6],[96.15,Z4-13.6,'l']"],
['lights:[swordLight(d.SW,.8,lerp(1,GK','lights:[{type:0,p:[1.5,1.5,Z4-15.2-4.1*(kq-1)],r:.15,e:mul([34,27,15],1-ss(96.2,96.6,t)),range:2.4,nf:1},swordLight(d.SW,.8,lerp(1,GK'],
]);
R('js/shots5.mjs',[
['nf(add(o,[2.4,1.4,3.2]),mul([90,84,86],ss(140.4,140.6,t)),.5)','{...nf(add(org(s.K[2].G),[1.0+.8*(t-140.48),1.6+2.0*(t-140.48),-.7+5*(t-140.48)]),[13,12.5,14],.35),range:2.1}'],
['i===2?T(.2+.5*u,1.0+2.6*u-4.6*u*u,.35+4.6*u)','i===2?T(.2+.8*u,1.0+2.6*u-4.6*u*u,.35+5.4*u)']]);
R('js/shots3.mjs',[['i+5,1.1).map(v=>({...v,tcol:1.35}))),','i+5,1.1).map(v=>({...v,tcol:1.35}))),...[[4.6,8.5,.9],[6.3,19,1.5],[-5.8,27,1.7],[3.4,41,2.0]].flatMap(([x,z,q],i)=>fire([x,DY,Z39+z],q,tt,i+21,1.0).map(v=>({...v,tcol:1.45}))),']]);
