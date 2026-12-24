// THE LAST GATE: original score in D minor. grid: beat .45 s with a beat on 8.10 (so it starts on 0.00), second grid from 21.86
import * as Y from './synth.mjs'; const {Bus,strings,spic,brass,solo,choir,piano,drum,taiko,snare,metal,cymbal,sub,braam,riser,pulse,tick}=Y;
const b1=k=>8.1+.45*k, b2=k=>21.86+.45*k;
// a melody is one breath: each note slides in from the last, repeated notes and leaps beyond an octave are struck again
const mel=(f,b,t0,seq,bt)=>{let t=t0,q=0;for(const[m,n,...r]of seq){if(m){const d=q?q-m:0;Y.legato(d&&Math.abs(d)<=12?d:0);f(b,t,n*bt*.99,m,...r);Y.legato(0);}q=m;t+=n*bt;}};
export function music(len=30.6){ const S={str:new Bus(len),br:new Bus(len),ch:new Bus(len),pr:new Bus(len),lo:new Bus(len),so:new Bus(len),hy:new Bus(len)}; Y.reseed(42);
 const swell=u=>.35+.65*Math.sin(Math.min(1,u*1.02)*Math.PI*.5), arc=u=>Math.sin(Math.PI*(.12+.80*u)), cresc=u=>.15+.85*u*u;
 // ---- I. alone (0-4.7): drone, wide open fifths, a solo cello states the soldier's four notes
 strings(S.lo,0,4.9,26,.75,{at:1.0,rel:.6,bright:.3,n:8});strings(S.lo,0,4.9,38,.6,{at:1.2,rel:.6,bright:.3});strings(S.str,.4,4.3,57,.30,{at:1.4,bright:.25});strings(S.str,.4,4.3,62,.26,{at:1.4,bright:.25});choir(S.ch,.3,2.6,50,.42,'oo',{at:1.2});choir(S.ch,.3,2.6,57,.34,'oo',{at:1.2});
 mel(solo,S.so,b1(-16),[[50,1.5,.75],[57,.5,.7],[58,1,.85],[57,1,.75],[53,1.2,.7],[52,.8,.6]],.45);
 sub(S.lo,.9,1.8,.8,60,29);sub(S.lo,2.7,1.8,.9,60,29); taiko(S.pr,.9,.55,5,{f:52});taiko(S.pr,2.7,.7,5,{f:52}); cymbal(S.pr,1.4,1.3,.30,{swell:1});
 strings(S.str,3.0,1.8,69,.30,{at:.7,bright:.35,shape:cresc});strings(S.str,3.0,1.8,74,.30,{at:.7,bright:.35,shape:cresc});brass(S.br,3.15,1.5,50,.40,{at:.5,shape:cresc});brass(S.br,3.15,1.5,57,.34,{at:.5,shape:cresc});
 // ---- II. the weapon, the enemy (4.5-8.1): ostinato wakes, two braams
 const ost=[50,50,53,50,57,50,53,50];for(let k=0;k<16;k++){const t=b1(-8)+k*.225;const v=.45+.45*k/16;spic(S.str,t,ost[k%8]-(k<8?0:0),v);if(k>=6)spic(S.str,t,ost[k%8]+12,v*.7,{pan:.3});if(k%4===0)taiko(S.pr,t,.35+.03*k,3);}
 riser(S.pr,4.7,1.13,.55,{p0:147,oct:1});cymbal(S.pr,4.9,.95,.7,{swell:1});choir(S.ch,5.0,.9,62,.5,'ah',{at:.6,shape:cresc,rel:.2});choir(S.ch,5.0,.9,69,.5,'ah',{at:.6,shape:cresc,rel:.2});
 metal(S.pr,5.85,.9,{f:523,d:2.6,k:1.7});choir(S.ch,5.85,.7,74,.55,'ah',{at:.03,rel:.8});sub(S.lo,5.85,1,.6,80,37);
 braam(S.br,6.3,.95,1.0,26);sub(S.lo,6.3,1.5,.9,70,30);taiko(S.pr,6.3,1,6,{f:50}); braam(S.br,7.2,.8,1.15,29);sub(S.lo,7.2,1.3,1,80,34);taiko(S.pr,7.2,1.05,6,{f:50}); for(let k=0;k<4;k++)taiko(S.pr,b1(-1)+k*.1125,.4+.14*k,3);riser(S.pr,7.3,.78,.6,{p0:174,oct:1.5});brass(S.br,7.2,.85,62,.75,{shape:cresc,at:.3});brass(S.br,7.2,.85,65,.7,{shape:cresc,at:.3});
 // ---- III. she holds (8.1-10.8): huge half-time chords, choir, brass clusters resolving
 const CH={Dm:[38,50,57,62,65],Bb:[34,46,58,62,65],F:[41,53,57,60,65],C:[36,48,55,60,64],Gm:[31,43,58,62,67],A:[33,45,57,61,64],D:[38,50,57,62,66],G:[31,43,59,62,67],Asus:[33,45,57,62,64]};
 const chord=(t,d,c,v,o={})=>{const n=CH[c];strings(S.lo,t,d,n[0],v*.9,{bright:.7,at:.05});strings(S.lo,t,d,n[1],v*.7,{bright:.7,at:.06});for(const m of n.slice(2)){strings(S.str,t,d,m,v*.55,{bright:.65,at:.07});strings(S.str,t,d,m+12,v*.42,{bright:.75,at:.08});}if(o.br!==0){brass(S.br,t,d*.95,n[1],v*.75,{n:5});brass(S.br,t,d*.95,n[2],v*.55);brass(S.br,t,d*.95,n[0],v*.7,{n:4});}if(o.ch!==0)for(const m of n.slice(2))choir(S.ch,t,d,m+(o.chu||0),v*.62,o.vow||'ah',{at:.10,rel:.35});};
 chord(8.1,.88,'Dm',1.0);chord(9.0,.88,'Bb',.95);chord(9.9,.88,'C',1.0,{chu:0}); [8.1,9.0,9.9].forEach((t,i)=>{taiko(S.pr,t,1.1,7,{f:54});sub(S.lo,t,.9,.85,75,33);cymbal(S.pr,t,1.6,i?.45:.9);}); mel((b,t,d,m,v)=>{brass(b,t,d,m,v,{n:6});brass(b,t,d,m-12,v*.6);},S.br,8.1,[[62,1.5,.95],[69,.5,.9],[70,1,1],[69,1,.9],[72,1.1,1],[74,.9,1.05]],.45);
 for(let k=0;k<24;k++){const t=8.1+k*.1125;const n=[62,65,69,65,62,65,69,74][k%8]-(k>=16?2:k>=8?0:0);spic(S.str,t,n,.55+.2*(k%4===0));}
 for(let k=0;k<6;k++)taiko(S.pr,b1(4)+k*.15,.55+.08*k,4);snareRoll(S.pr,10.1,.7,.5);
 // ---- IV. the charge (10.8-14.4): driving, theme in horns over running strings
 const pr=['Dm','Bb','F','C'];for(let q=0;q<4;q++){const t=b1(6+q*2);chord(t,.86,pr[q],.82,{ch:q>1?1:0,br:0});const n=CH[pr[q]];brass(S.br,t,.30,n[1],.95);brass(S.br,t,.30,n[0],.95);brass(S.br,t+.675,.18,n[1],.8);const arp=[n[2],n[3],n[4],n[3]];for(let k=0;k<8;k++){spic(S.str,t+k*.1125,arp[k%4]+(k>3?12:0),.75+.25*(k%4===0),{pan:-.2});spic(S.str,t+k*.1125,n[1]+(k%2?0:0),.7,{pan:.25});}
   [0,.225,.45,.5625,.675].forEach((d,i)=>taiko(S.pr,t+d,[1.05,.5,.9,.45,.7][i],i%2?3:5));sub(S.lo,t,.5,.6,80,38);snare(S.pr,t+.45,.9,.1);metal(S.pr,t+.225,.35,{f:900,d:.5,k:9,pan:.5});metal(S.pr,t+.675,.35,{f:1100,d:.5,k:9,pan:-.5});}
 const hn=(b,t,d,m,v)=>{brass(b,t,d,m,v,{n:7,bright:.72});brass(b,t,d,m-12,v*.7,{n:4});}; mel(hn,S.br,10.8,[[62,1.5,1.0],[69,.5,.95],[74,1.5,1.05],[72,.5,.95],[69,1,1],[72,.5,.95],[77,.5,1.05],[76,1.5,1.08],[72,.5,1]],.45);
 cymbal(S.pr,10.8,2,.95);cymbal(S.pr,12.6,1.8,1);sub(S.lo,12.6,1.3,1.1,85,30);cymbal(S.pr,13.7,.7,.8,{swell:1});
 // ---- V. slow motion (14.4-16.2): everything lifts, choir alone on a suspended chord
 for(const m of[43,55])strings(S.lo,14.4,1.75,m,.7,{at:.12,bright:.4});for(const m of[62,65,70,74])choir(S.ch,14.4,1.72,m,.72,'ah',{at:.15,rel:.12,shape:swell});for(const m of[74,79,82])strings(S.str,14.4,1.75,m,.42,{at:.2,bright:.5,rel:.1,shape:swell});mel(hn,S.br,14.4,[[74,2,.85],[77,1.2,.95],[79,.8,1.0]],.45);taiko(S.pr,14.85,1.1,7,{f:48});sub(S.lo,14.85,1.6,1.1,90,27);riser(S.pr,15.2,1.0,.6,{p0:220,oct:1});
 taiko(S.pr,16.2,1.25,8,{f:46});sub(S.lo,16.2,1.7,1.2,90,25,{dk:1.6});braam(S.br,16.2,.25,1.0,25);
 // ---- VI. down (17.6-19.8): one high string, a piano, the four notes slowed
 strings(S.str,17.3,3.0,86,.13,{at:1.0,bright:.15,n:4,rel:.6});strings(S.str,17.3,3.0,81,.10,{at:1.2,bright:.15,n:4,rel:.6});piano(S.so,17.72,62,.95,3.5);piano(S.so,17.72,50,.6,3.5);piano(S.so,18.40,69,.8,3.2,.1);piano(S.so,18.95,70,.9,3,.05);piano(S.so,19.5,69,.8,2.6);strings(S.lo,18.2,2.2,38,.35,{at:1.2,bright:.2});
 // ---- VII. the rise (19.8-21.86)
 const up=[50,53,57,62,65,69,74,77,81];for(let k=0;k<9;k++){const t=19.835+k*.225;strings(S.str,t,2.02-k*.225,up[k],.34+.05*k,{at:.08,bright:.35+.05*k,shape:cresc,rel:.08});}for(let k=0;k<18;k++){const t=19.835+k*.1125;spic(S.str,t,[62,65,69,65][k%4]+(k>8?12:0),.35+.035*k);if(k%2===0)taiko(S.pr,t,.25+.045*k,3+(k>8?2:0));}choir(S.ch,20.3,1.5,62,.8,'ah',{at:.6,shape:cresc,rel:.08});choir(S.ch,20.3,1.5,69,.8,'ah',{at:.6,shape:cresc,rel:.08});choir(S.ch,20.3,1.5,74,.7,'ah',{at:.6,shape:cresc,rel:.08});brass(S.br,20.3,1.5,57,.9,{at:.5,shape:cresc,rel:.06});brass(S.br,20.3,1.5,50,.9,{at:.5,shape:cresc,rel:.06});riser(S.pr,20.2,1.62,.9,{p0:147,oct:2});cymbal(S.pr,20.6,1.22,1.1,{swell:1});snareRoll(S.pr,20.7,1.12,.8);
 // ---- VIII. triumph (21.86-25.0)
 const tr=[['Dm',2],['Bb',2],['F',1],['C',1.6]];let t=21.86;for(const[c,n]of tr){const d=n*.45;chord(t,d*.97,c,1.05,{chu:12,vow:'ah'});taiko(S.pr,t,1.15,8,{f:52});sub(S.lo,t,.8,.9,80,34);cymbal(S.pr,t,1.7,.85);for(let k=0;k<n*4;k++){const a=CH[c];spic(S.str,t+k*.1125,[a[2],a[3],a[4],a[3]][k%4]+12,.75);spic(S.str,t+k*.1125,a[1],.7,{pan:.3});if(k%2===1)taiko(S.pr,t+k*.1125,.45,3);}if(n>1){snare(S.pr,t+.45,1,.1);taiko(S.pr,t+.45,.95,5);}t+=d;}
 const top=(b,tt,d,m,v)=>{hn(b,tt,d,m,v);strings(S.str,tt,d,m+12,v*.55,{bright:.9,at:.05});choir(S.ch,tt,d,m+12,v*.55,'ah',{at:.06,rel:.25});}; mel(top,S.br,21.86,[[62,1,1.05],[69,.5,1],[74,.5,1.05],[77,1.5,1.12],[76,.5,1.05],[74,.5,1.05],[72,.5,1.05],[79,1.6,1.15]],.45);
 riser(S.pr,24.2,1.45,.9,{p0:196,oct:2.2});cymbal(S.pr,24.5,1.15,1.1,{swell:1});choir(S.ch,25.0,.62,69,.8,'ah',{at:.02,rel:.05,shape:cresc});choir(S.ch,25.0,.62,73,.8,'ah',{at:.02,rel:.05,shape:cresc});choir(S.ch,25.0,.62,76,.8,'ah',{at:.02,rel:.05,shape:cresc});
 // ---- IX. it falls (25.75), then dawn in D major
 taiko(S.pr,25.75,1.5,10,{f:42});sub(S.lo,25.75,2.6,1.5,95,24,{dk:1.1,k:2.4});cymbal(S.pr,25.75,3,1.2,{k:1.1});braam(S.br,25.75,.8,1.1,26);taiko(S.pr,27.12,.95,7,{f:44});sub(S.lo,27.12,1.6,1.0,60,26);
 for(const[m,v]of[[38,.7],[50,.6],[57,.5],[62,.45],[66,.45],[69,.4],[74,.36]])strings(m<52?S.lo:S.str,27.3,3.0,m,v,{at:.7,rel:.5,bright:.42,shape:u=>.55+.45*Math.sin(Math.PI*Math.min(1,.15+u*.75))});for(const m of[62,66,69])choir(S.ch,27.6,2.6,m,.42,'oh',{at:.8,rel:.5});for(const m of[74,78])choir(S.ch,28.55,1.5,m,.34,'ah',{at:.5,rel:.5});
 const wh=(b,tt,d,m,v)=>{brass(b,tt,d,m,v,{n:5,bright:.30,at:.12,rel:.4});}; mel(wh,S.br,27.45,[[50,1.2,.62],[57,.8,.62],[62,1.2,.68],[61,.4,.6],[66,2.4,.74]],.45);solo(S.so,28.55,1.5,74,.45,{at:.2,rel:.5});piano(S.so,28.55,74,.6,2);piano(S.so,28.55,38,.7,2.2);
 // ---- hybrid layer under the orchestra: a clock before the fight, driven pulses in the charge and the triumph
 for(let k=0;k<16;k++){const t=.9+k*.225;tick(S.pr,t,(k%4===0?.30:.16)*(.5+.5*k/16),k%2?.35:-.35,k%4===0?1700:2300);} for(let k=0;k<16;k++)tick(S.pr,4.5+k*.1125,.10+.012*k,k%2?.5:-.5,2600);
 for(let k=0;k<16;k++)pulse(S.hy,4.5+k*.1125,.07,k%8<6?26:29,.18+.030*k,{hi:500+130*k});
 for(let k=0;k<24;k++)pulse(S.hy,8.1+k*.1125,.085,[26,34,36][k/8|0]+(k%4===3?12:0),(k%4===0?1:.62)*.85,{hi:2600});
 {const r=[26,34,29,36];for(let k=0;k<32;k++)pulse(S.hy,10.8+k*.1125,.075,r[k/8|0]+(k%8===6?12:k%8===3?7:0),(k%4===0?1.05:.7),{hi:1900+60*k,k:19});}
 for(let k=0;k<18;k++)pulse(S.hy,19.835+k*.1125,.07,26+(k>12?12:0),.12+.045*k,{hi:300+190*k});
 {const q=[[26,8],[34,8],[29,4],[36,8]];let k0=0;for(const[m,n]of q){for(let k=0;k<n;k++)pulse(S.hy,21.86+(k0+k)*.1125,.085,m+(k%4===3?12:0),k%4===0?1.1:.75,{hi:3000,k:15});k0+=n;}}
 return S;}
function snareRoll(b,t,d,v){const n=Math.round(d/.042);for(let i=0;i<n;i++)Y.snare(b,t+i*d/n,v*(.2+.8*(i/n)**1.6),.15*(Y.rnd()*2-1));}
