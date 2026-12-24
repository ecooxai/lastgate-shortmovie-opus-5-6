import R from './ed.mjs';
R('tools/playlist.mjs',[['[95.4,141,0]','[95.4,97.35,0],[97.8,121.3,0],[122.2,141,0]']]);
R('js/film_core.mjs',[['const gl={time:tc,...look.glob','const gl={time:tc,heroPos:[0,0,-1],...look.glob']]);
R('core/mat.h',[['n=norm(mix(n,pn,pud)); rough=mixf(rough,.025f,pud);','if(G.heroPos[2]>0){ float a=G.time-G.heroPos[2],dx=q.x-G.heroPos[0],dz=q.z-G.heroPos[1]; if(a>0&&a<4.f){ float d=fsqrt(dx*dx+dz*dz)+1e-3f,e=(d-1.2f-a*8.f)/(1.1f+a*.9f); if(e>-3.f&&e<3.f){ float am=.42f*fexp(-e*e)*fexp(-a*1.1f)/(1+d*.05f)*(1-sstep(.15f,.6f,fw))*fsin(e*6.f); pn=norm(pn+v3(am*dx/d,0,am*dz/d)); } } } n=norm(mix(n,pn,pud)); rough=mixf(rough,.025f,pud);']]);
R('js/shots4.mjs',[
['const G42=(t,Tw=2.5)=>({root:mm(T(0,0,Zc-3.0*(t-Tf)),RY(180)),...walkRobot((t-Tf)/Tw,{v:3.0,T:Tw}),open:.3,core:1.1,eye:2.2});',
 'const G42=(t,Tw=2.5)=>{const w=walkRobot((t-Tf)/Tw,{v:3.0,T:Tw}),x=t-Tf,h=x<=0?0:Math.min(1,x/.2)**.7*Math.exp(-Math.max(0,x-.2)*3.4);return{root:mm(T(0,0,Zc-3.0*(t-Tf)),RY(180)),...w,pel:[w.pel[0],w.pel[1]-1.15*h,w.pel[2]],spine:[w.spine[0]+9*h,w.spine[1],w.spine[2]],open:.3,core:1.1,eye:2.2};};'],
['shake:.010+.055*hit};\n  return{cam,','shake:.010+.095*hit};\n  return{glob:{heroPos:[footL[0],footL[2],Tf]},cam,'],
['mesh:\'h_paul\',mat:\'hero\',M:mul3(T(PP[0],PP[1],PP[2]),RY(180),RX(-300*xx),RZ(200*xx),S(1.35,.95,1.35)),seed:7','mesh:\'r_plate\',mat:\'hero\',M:mul3(T(PP[0],PP[1],PP[2]),RY(180),RX(-300*xx),RZ(200*xx),S(.42,.5,.42)),seed:7'],
['const x=Math.max(0,t-TH-.06)','const x=Math.max(0,t-TH-.13)'],['const sx=1.05*(1-Math.exp(-xx*3.2))','const sx=.62*(1-Math.exp(-xx*3.2))'],
['return{cam,hero:d.H,crack:.95,robot:R,robots:[1,2,5,6].map(i=>giant(i,t)),ex:[...set({litter:1}),...s.deb.out(t)',
 `const kq=1.0+(t-95.4),ks=kq*2.5;return{glob:{heroPos:[10,Z4-6,98.55]},cam,hero:d.H,crack:.95,robot:R,robots:[1,2,5,6].map(i=>giant(i,t)),ex:[...(t<96.6?[{hood:1,mesh:'cr7'+Math.floor((ks%1)*6)%6,mat:'rcoat',M:mul3(T(-.86-.42*kq,.04*Math.abs(Math.sin(ks*6.283)),Z4-12.5-4.1*kq),RY(178)),seed:3,hx:4,hy:0}]:[]),...set({litter:1}),...s.deb.out(t)`],
['vols:tt=>[...fires(tt),...dustRing({t:98.5,p:[10,0,Z4-6],R:17','vols:tt=>[...fires(tt),...(tt<97.4?dustRing({t:94.2,p:[.4,0,Z4-10.6],R:5,sy:.5,sigma:.35,life:3.2,seed:6},tt):[]),...dustRing({t:98.5,p:[10,0,Z4-6],R:17'],
['rim:mul([.30,.44,.68],1+.6*u)','rim:mul([.24,.35,.55],1+.6*u)'],['mul([210,150,110],2+4*u)','mul([210,150,110],1.6+3*u)'],['mul([80,125,200],3+7*u)','mul([80,125,200],2.3+5*u)'],
]);
R('js/shots5.mjs',[['const G=mm(mul3(T(sd*(.5+2.9*u),1.0+1.5*u-5.6*u*u,.5*u)','const G=mm(mul3(i===2?T(.2+.5*u,1.0+2.6*u-4.6*u*u,.35+4.6*u):T(sd*(.5+2.9*u),1.0+1.5*u-5.6*u*u,.5*u)']]);
R('js/hero.mjs',[['b.tube(pts,w=>rk*(','b.tube(pts,w=>rk*(1+.35*SMI(xp))*(']]);
let s=(await import('fs')).readFileSync('js/shots6.mjs','utf8');console.log(s.match(/.{60}\[174\.46,\.92\].{80}/)[0]);
R('js/shots6.mjs',[['[174.95,.84],[175.35,.70],[176.4,.70]','[174.95,.88],[175.35,.81],[176.4,.80]']]);
