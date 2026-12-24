// THE HUNT: score. local time = film time - 30. twelve-count at .15 s (3+3+2+2+2), D minor, the soldier's four notes D A Bb A
import * as Y from './synth.mjs'; const {Bus,strings,spic,brass,solo,choir,piano,drum,taiko,snare,metal,cymbal,sub,braam,riser,pulse,tick}=Y;
export function music2(len=30.6){ const S={str:new Bus(len),br:new Bus(len),ch:new Bus(len),pr:new Bus(len),lo:new Bus(len),so:new Bus(len),hy:new Bus(len)}; Y.reseed(4242);
 const g=.15,cresc=u=>.15+.85*u*u,swell=u=>.35+.65*Math.sin(Math.min(1,u*1.02)*Math.PI*.5); const mel=(f,b,t,seq,bt)=>{for(const[m,n,...r]of seq){if(m)f(b,t,n*bt*.97,m,...r);t+=n*bt;}};
 const CH={Dm:[38,50,57,62,65],Bb:[34,46,58,62,65],F:[41,53,57,60,65],C:[36,48,55,60,64],Gm:[31,43,58,62,67],A:[33,45,57,61,64],Eb:[39,51,58,63,67],D:[38,50,57,62,66],Csm:[37,49,56,61,64]};
 const hn=(b,t,d,m,v)=>{brass(b,t,d,m,v,{n:7,bright:.72});brass(b,t,d,m-12,v*.7,{n:4});};
 const pad=(t,d,c,v,o={})=>{const n=CH[c];strings(S.lo,t,d,n[0],v*.9,{bright:.6,at:o.at||.05});strings(S.lo,t,d,n[1],v*.7,{bright:.6,at:o.at||.06});for(const m of n.slice(2)){strings(S.str,t,d,m,v*.5,{bright:.6,at:o.at||.07});strings(S.str,t,d,m+12,v*.4,{bright:.7,at:o.at||.08});}if(o.br)for(const m of n.slice(0,3))brass(S.br,t,d*.95,m,v*.6*o.br,{n:4});if(o.ch)for(const m of n.slice(2))choir(S.ch,t,d,m+(o.chu||0),v*.6*o.ch,o.vow||'ah',{at:.10,rel:.35});};
 // the twelve-count: accents on 0 3 6 8 10
 const ACC=[1,0,0,.8,0,0,.95,0,.75,0,.85,0];
 const groove=(t,c,v,o={})=>{const n=CH[c];const N=o.n||12;for(let k=0;k<N;k++){const q=t+k*g,a=ACC[k%12];const arp=[n[2],n[3],n[4],n[3]+(k>5?12:0)];spic(S.str,q,(o.up?12:0)+arp[k%4],v*(.5+.45*a),{pan:-.2});spic(S.str,q,n[1]+(k%12===8||k%12===10?7:0),v*(.45+.5*a),{pan:.25});pulse(S.hy,q,.085,n[0]-12+(a?0:12)+(k%12===10?7:0),v*(a?1.05:.55),{hi:1500+110*k+1200*v,k:17});if(a){taiko(S.pr,q,v*a*(k%12===0?1.1:.8),k%12===0?6:4,{f:k%12===0?54:66});if(o.st!==0){brass(S.br,q,.10,n[1],v*a*.85);brass(S.br,q,.10,n[0],v*a*.8);}}else if(o.fill)taiko(S.pr,q,v*.34,2,{f:98});if(k%12===6||k%12===10)snare(S.pr,q,v*.7,.12);tick(S.pr,q,.10*v+(a?.05:0),k%2?.5:-.5,2600);}sub(S.lo,t,.6,v*.7,78,36);};
 const roll=(t,d,v)=>{const n=Math.round(d/.042);for(let i=0;i<n;i++)snare(S.pr,t+i*d/n,v*(.2+.8*(i/n)**1.6),.15*(Y.rnd()*2-1));};
 // I. it was only the first (0-2.4)
 strings(S.lo,0,2.5,26,.6,{at:.9,rel:.4,bright:.25,n:8});strings(S.str,0,2.4,62,.16,{at:1,bright:.2});strings(S.str,0,2.4,63,.14,{at:1.1,bright:.2}); metal(S.pr,.50,.7,{f:311,d:2.6,k:1.6});sub(S.lo,.50,1.3,.7,62,30);piano(S.so,.50,38,.8,2.4);metal(S.pr,.95,.4,{f:466,d:2,k:2});
 for(let k=0;k<9;k++){strings(S.str,1.05+k*.10,1.42-k*.10,74+[0,1,3,6,7,9,12,13,15][k],.11+.02*k,{at:.25,bright:.3,shape:cresc,n:4,rel:.10});}choir(S.ch,1.0,1.42,62,.5,'oo',{at:.6,shape:cresc,rel:.1});choir(S.ch,1.0,1.42,63,.5,'oo',{at:.6,shape:cresc,rel:.1});choir(S.ch,1.0,1.42,69,.42,'oo',{at:.6,shape:cresc,rel:.1});riser(S.pr,1.1,1.3,.6,{p0:147,oct:1});
 braam(S.br,2.40,.7,.85,26);taiko(S.pr,2.40,1.1,7,{f:50});sub(S.lo,2.40,1.3,.9,75,30);
 // II. the bike (2.4-4.2)
 for(let k=0;k<12;k++){const t=2.4+k*g;const v=.30+.045*k;pulse(S.hy,t,.08,k%12===10?33:26,v*.9,{hi:400+190*k});spic(S.str,t,[50,57,58,57][k%4],v);if(k>5)spic(S.str,t,[62,65,69,65][k%4],v*.8,{pan:.3});if(ACC[k])taiko(S.pr,t,v*.9,3);}
 sub(S.lo,3.36,.8,.7,95,40);riser(S.pr,3.3,.9,.8,{p0:174,oct:1.8});cymbal(S.pr,3.3,.9,.9,{swell:1});roll(3.75,.45,.6);brass(S.br,3.3,.9,57,.7,{shape:cresc,at:.3,rel:.05});brass(S.br,3.3,.9,62,.7,{shape:cresc,at:.3,rel:.05});
 // III. launch (4.2-7.8): theme over the twelve
 cymbal(S.pr,4.2,2,1);groove(4.2,'Dm',.95);groove(6.0,'Bb',.98,{fill:1}); pad(4.2,1.75,'Dm',.45);pad(6.0,1.75,'Bb',.5,{ch:.7});
 mel(hn,S.br,4.2,[[62,3,1],[69,3,1],[70,2,1.05],[69,2,.95],[65,2,.95],[64,1.5,.95],[62,1.5,.9],[69,3,1.05],[74,3,1.08],[72,3,1.05]],g);
 // IV. through the tower (7.8-10.5): up a step, strings scatter
 cymbal(S.pr,7.8,1.6,1);sub(S.lo,7.8,1.2,1,85,30);groove(7.8,'Gm',1,{fill:1});groove(9.6,'A',1.05,{n:6,fill:1,up:1});for(let k=0;k<18;k++){const t=7.8+k*g;spic(S.str,t+g/2,[79,77,74,70,67,70,74,77][k%8]+(k>11?2:0),.55,{pan:.4});}mel((b,t,d,m,v)=>{brass(b,t,d,m,v,{n:6});brass(b,t,d,m+7,v*.6);},S.br,7.8,[[55,3,1],[58,3,1],[62,3,1.05],[61,3,1.05],[64,3,1.1],[67,3,1.15]],g);riser(S.pr,9.6,.9,.8,{p0:220,oct:1.5});roll(9.9,.6,.8);
 // out into the light: one bar of open air
 cymbal(S.pr,10.2,1.8,.9);pad(10.2,.32,'D',.9,{ch:1,br:.8,chu:12});
 // V. on the tail (10.5-13.2)
 braam(S.br,11.02,.5,1.1,27);groove(10.5,'Eb',.9,{n:6});groove(11.4,'Dm',1,{n:6,fill:1});sub(S.lo,11.90,.8,1,90,34);taiko(S.pr,11.90,1.2,7,{f:50});metal(S.pr,11.90,.9,{f:700,d:1.6,k:2.6});brass(S.br,11.90,.18,50,1.1);brass(S.br,11.90,.18,51,1.1);brass(S.br,12.10,.5,61,1.1);brass(S.br,12.10,.5,57,1);brass(S.br,12.10,.5,45,1.1);cymbal(S.pr,12.10,1.4,.9);taiko(S.pr,12.10,1.25,8,{f:48});groove(12.30,'A',.8,{n:6});
 for(let k=0;k<9;k++)strings(S.str,12.3+k*.1,.95-k*.1,57+[0,4,7,12,16,19,24,28,31][k],.3,{at:.05,bright:.6,shape:cresc,rel:.1,n:5});
 // VI. falling (13.2-16.4): breath held, a voice, then the line catches at 15.3
 for(const m of[34,46])strings(S.lo,13.2,2.15,m,.45,{at:.3,bright:.3});for(const m of[62,65,69,74])choir(S.ch,13.2,2.1,m,.55,'ah',{at:.4,rel:.1,shape:swell});for(const m of[81,86])strings(S.str,13.2,2.1,m,.16,{at:.6,bright:.25,n:5});solo(S.so,13.35,.75,74,.8,{at:.12});solo(S.so,14.05,.45,77,.85);solo(S.so,14.45,.85,81,.95,{rel:.2});for(let k=0;k<7;k++)drum(S.pr,13.4+k*.27,.18+.03*k,{f:46,d:.6});riser(S.pr,14.3,1.0,.7,{p0:294,oct:1});
 taiko(S.pr,15.3,1.35,9,{f:46});sub(S.lo,15.3,1.5,1.15,92,27);cymbal(S.pr,15.3,2.2,1.1);metal(S.pr,15.3,1,{f:523,d:2.4,k:1.6});pad(15.3,1.05,'Bb',1,{ch:1,br:1,chu:12});roll(15.85,.55,.8);
 // VII. over their backs (16.4-20): the theme at full height
 cymbal(S.pr,16.4,2,1.1);groove(16.4,'Dm',1.05,{n:6,fill:1,up:1});groove(17.3,'F',1.05,{n:6,fill:1,up:1});groove(18.2,'C',1.08,{n:6,fill:1,up:1});groove(19.1,'Gm',1.1,{n:6,fill:1,up:1});pad(16.4,.88,'Dm',.6,{ch:.9});pad(17.3,.88,'F',.6,{ch:.9});pad(18.2,.88,'C',.62,{ch:.95});pad(19.1,.88,'Gm',.65,{ch:1});
 const top=(b,t,d,m,v)=>{hn(b,t,d,m,v);strings(S.str,t,d,m+12,v*.55,{bright:.9,at:.05});choir(S.ch,t,d,m+12,v*.45,'ah',{at:.05,rel:.2});};mel(top,S.br,16.4,[[62,3,1.05],[69,3,1.05],[72,2,1.05],[69,2,1],[77,2,1.12],[76,3,1.1],[72,3,1.05],[74,3,1.12],[79,3,1.18]],g);[17.5,18.24,19.02,19.55].forEach((t,i)=>{taiko(S.pr,t,1.1,6,{f:52});cymbal(S.pr,t,1.1,.7);});
 // VIII. the alpha (20-23.2): it all drops
 sub(S.lo,20,1.6,.9,70,24);strings(S.str,20,.84,86,.35,{at:.1,bright:.6,shape:cresc,rel:.04});strings(S.str,20,.84,87,.35,{at:.1,bright:.6,shape:cresc,rel:.04});cymbal(S.pr,20,.86,1,{swell:1});braam(S.br,20.86,.9,1.3,25);taiko(S.pr,20.86,1.4,9,{f:44});sub(S.lo,20.86,1.6,1.2,90,26);
 for(let k=0;k<14;k++){const t=21.5+k*.12;strings(S.str,t,.34,[86,83,80,77,74,71,68,65,62,59,56,53,50,47][k],.42,{at:.02,bright:.8,rel:.12});spic(S.str,t,[74,71,68,65,62,59,56,53,50,47,44,41,38,35][k],.8);if(k%2===0)taiko(S.pr,t,.5+.03*k,4);}braam(S.br,21.9,.7,1.05,24);braam(S.br,22.6,.55,1.15,23);riser(S.pr,22.2,1.0,.8,{p0:196,oct:1.8});
 // IX. the spear (23.2-26.5)
 for(let k=0;k<8;k++){const t=23.2+k*g*.95;pulse(S.hy,t,.09,25,.7+.05*k,{hi:900+300*k});taiko(S.pr,t,.5+.07*k,4);spic(S.str,t,[61,64,68,73][k%4],.7+.04*k);spic(S.str,t,49,.8);}choir(S.ch,23.5,.82,61,.9,'ah',{at:.3,shape:cresc,rel:.03});choir(S.ch,23.5,.82,68,.9,'ah',{at:.3,shape:cresc,rel:.03});choir(S.ch,23.5,.82,73,.9,'ah',{at:.3,shape:cresc,rel:.03});brass(S.br,23.5,.82,49,1,{at:.3,shape:cresc,rel:.03});brass(S.br,23.5,.82,56,1,{at:.3,shape:cresc,rel:.03});roll(23.8,.52,.9);cymbal(S.pr,23.5,.84,1.1,{swell:1});
 taiko(S.pr,24.34,1.5,10,{f:44});sub(S.lo,24.34,1.4,1.2,95,28);cymbal(S.pr,24.34,2.4,1.2);pad(24.34,1.2,'D',1.05,{ch:1.1,br:1.1,chu:12});mel(top,S.br,24.34,[[62,1.5,1.1],[69,1.5,1.12],[74,5,1.2]],g);taiko(S.pr,24.62,1.2,8,{f:48});
 taiko(S.pr,25.62,1.5,10,{f:40});sub(S.lo,25.62,2.2,1.3,80,22,{dk:1.3});
 // X. the far bank (26.5-30)
 strings(S.lo,26.4,3.7,26,.42,{at:1.2,rel:.5,bright:.2,n:8});strings(S.str,26.6,3.4,57,.16,{at:1.2,bright:.2});strings(S.str,26.6,3.4,62,.14,{at:1.2,bright:.2});mel(solo,S.so,26.75,[[50,1.6,.7],[57,.9,.68],[58,1.1,.78],[57,1.2,.66]],.45);
 choir(S.ch,28.3,1.6,50,.5,'oo',{at:.6,rel:.4});choir(S.ch,28.3,1.6,51,.45,'oo',{at:.7,rel:.4});metal(S.pr,28.85,.9,{f:392,d:2.4,k:1.5});metal(S.pr,29.0,.6,{f:415,d:2.2,k:1.6,pan:.3});braam(S.br,28.85,.75,.85,26);sub(S.lo,28.85,1.2,.9,64,28);taiko(S.pr,28.85,1,7,{f:48});
 return S; }
