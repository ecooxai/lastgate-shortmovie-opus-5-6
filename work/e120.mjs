import R from './ed.mjs';import fs from 'fs';
// 69: the whole face takes part
let h=fs.readFileSync('js/hero.mjs','utf8');const L=h.split('\n');const i=L.findIndex(l=>/const ex=ax-EY\[0\],ey=y-EY\[1\]/.test(l));console.log(L[i].slice(150),'\n',L[i+1].slice(0,300));
const n=(L[i]+'\n'+L[i+1]).split('lidLo(ex,q,open)').length-1;console.log('lidLo uses',n);
if(n===1){for(const k of[i,i+1])L[k]=L[k].replace('lidLo(ex,q,open)','(lidLo(ex,q,open)+.20*SMI(xp)*Math.pow(q,.7))');fs.writeFileSync('js/hero.mjs',L.join('\n'));}
R('js/hero.mjs',[["y-=.0050*A*","y-=.0064*A*"],["y-=.0020*A*","y-=.0034*A*"],["SMI(xp)*(.0024*(1-u)-.0006*u)","SMI(xp)*(.0040*(1-u)-.0010*u)"]]);
R('js/head.mjs',[["ell(ax-.0340,q[1]+.0225,q[2]-.0625,.0150,.0115,.0120)","ell(ax-.0345,q[1]+.0205,q[2]-.0640,.0155,.0118,.0128)"],["dep:(SMI(xp)?'v68_':'v67_')","dep:(SMI(xp)?'v69_':'v67_')"]]);
R('core/mat.h',[["g=fmin_(g,.46f);","g=fmin_(g,.46f); if(I.cus[3]>.45f)g*=sat(.30f+1.7f*fbm(po*64.f+v3(7,3,2),4,fw*64)+.45f*sat(.5f+gn*2.f));"]]);
// robots: heavier steps, and a big plate that tears off
R('js/robotrig.mjs',[["-load*.34,.10*load]","-load*.62,.16*load]"],["spine:[12+load*5","spine:[12+load*8"]]);
const PL=`{const Td=94.2,sw=t<Td?-150+34*ss(93.35,93.75,t)*Math.sin((t-93.35)*9)*Math.exp(-(t-93.35)*.6):0,u=t-Td;const A=[-3.5,5.1,Z4-3.6];if(u<=0)ex.push({mesh:'r_petal',mat:'robot',M:mul3(Tv(A),RY(155),RX(-180+sw+150),RZ(18),S(1.9,2.2,1.9)),seed:31,cus:[0,.5,0,0]});else{const y=A[1]-1.2*u-4.9*u*u,Tl=.87,b=y<.35;const q=b?Tl+.25*(1-Math.exp(-(u-Tl)*5)):u;ex.push({mesh:'r_petal',mat:'robot',M:mul3(T(A[0]+.8*q,Math.max(.22,y),A[2]-2.6*q),RY(155+60*q),RX(b?-88:-180+106*q),RZ(18+70*q),S(1.9,2.2,1.9)),seed:31,cus:[0,.5,0,0]});}}\n  `;
R('js/shots4.mjs',[["const cam={p:key([[93,[3.6,.50,Z4-15.5]]",PL+"const cam={p:key([[93,[3.6,.50,Z4-15.5]]"],
// rescue: the plate goes late, and out to the clear side; two of the last people still run
["if(t>=TH){const y=s.p0[1]+3.1*x-4.9*x*x,b=y<.09;const xx=b?.95+.10*(1-Math.exp(-(x-.95)*6)):x;PP=[s.p0[0]+.12*xx,","if(t>=TH){const x=Math.max(0,t-TH-.14),y=s.p0[1]+2.35*x-4.9*x*x,b=y<.09;const xx=b?.81+.10*(1-Math.exp(-(x-.81)*6)):x;const sx=1.05*(1-Math.exp(-xx*3.2));PP=[s.p0[0]+sx,"],
["M:mul3(T(s.p0[0]+.12*xx,Math.max(.09,y),s.p0[2]-2.40*xx)","M:mul3(T(PP[0],PP[1],PP[2])"],
["p:tt=>{const x=tt-TH;return[s.p0[0]+.12*x,s.p0[1]+3.1*x-4.9*x*x,s.p0[2]-2.4*x];}","p:tt=>{const x=Math.max(0,tt-TH-.14);return[s.p0[0]+1.05*(1-Math.exp(-x*3.2)),s.p0[1]+2.35*x-4.9*x*x,s.p0[2]-2.4*x];}"],
["const go=Math.max(0,t-TH-.20),","for(const[i,x0,z0,v,m]of[[1,3.3,Z4-9.6,5.2,'cr2'],[2,-3.2,Z4-8.2,5.6,'cr1'],[3,4.4,Z4-7.4,5.4,'cr4']]){const z=z0-v*(t-231.5),c=(((t*1.95+i*.37)%1)+1)%1;if(z>Z4-18.5)ex.push({mesh:m+Math.floor(c*6)%6,mat:'cd'+(i*2)%5,M:mul3(T(x0,.05*Math.abs(Math.sin(c*6.283)),z),RY(180),RZ(3*Math.sin(c*6.283)),S(1)),seed:i+40});}\n   const go=Math.max(0,t-TH-.20),"],
["e:mul([210,150,110],3+9*u),range:6","e:mul([210,150,110],2+4*u),range:6"],["e:mul([80,125,200],7+20*u),range:6","e:mul([80,125,200],3+7*u),range:6"]]);
// run: closer, blade up from the first frame; 54 starts in the warm light of the shot before
R('js/shots5.mjs',[["d:[-.55,.62,-.55]","d:[.10,.92,-.36]"],["fov:key([[121.3,.47],[123.0,.52,'s']","fov:key([[121.3,.40],[123.0,.45,'s']"],
["lights:[nf(add(cam.p,[-6,8,-6]),[60,66,84],3),","lights:[nf(add(cam.p,[-1.2,1.8,-.8]),mul([150,82,32],1-ss(128.4,129.3,t)),.5),nf(add(cam.p,[-6,8,-6]),[60,66,84],3),"],
["  if(t<137.3){const g2=","  if(t<137.3){const g2="]]);
// 57: the second half from the other side, close
let s=fs.readFileSync('js/shots5.mjs','utf8');s=s.replace("add_('57_bridge',136.2,141,inn,","const I57=").replace(/(const I57=s=>\{[\s\S]*?\};\}\)|const I57=s=>\{[\s\S]*?\}\);\}),\(s,t\)=>/,m=>m);fs.writeFileSync('work/s5.try',s);
R('js/shots2.mjs',[["['25_tail',40.5,43.2]","['25_tail',40.5,43.2,[[40.5,40.5],[42.7,42.7],[43.2,42.90]]]"]]);
R('js/world.mjs',[["am('rcoat',[{type:0,base:[.42,.222,.024],base2:[.42,.222,.024]","am('rcoat',[{type:0,base:o.part===1?[.40,.285,.030]:[.42,.222,.024],base2:o.part===1?[.40,.285,.030]:[.42,.222,.024]"]]);
R('tools/playlist.mjs',[["[84.98,95,0]","[84.98,90,0],[90.9,95,0]"]]);
R('work/extend.mjs',[["breath(T)+tear(T);","breath(T)+tear(T)*1.4;"],["fs.writeFileSync(B,out);","// 41 starts two beats later: video 96.90-97.80 comes out\nconst c0=Math.round(96.90*SR),cq=Math.round(.90*SR),cx=Math.round(.12*SR);for(let i=0;i<cx;i++){const u=i/cx;for(let c=0;c<2;c++){const p=o+4*(c0+i)+2*c,q=p+4*cq;out.writeInt16LE(Math.round(out.readInt16LE(p)*Math.cos(u*Math.PI/2)+out.readInt16LE(q)*Math.sin(u*Math.PI/2)),q);}}\nconst res=Buffer.concat([out.subarray(0,o+4*c0),out.subarray(o+4*(c0+cq))]);res.writeUInt32LE(res.length-8,4);res.writeUInt32LE(res.length-o,o-4);fs.writeFileSync(B,res);"]]);
