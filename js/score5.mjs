// THE TITAN: score. local time = film time - 120. everything climbs
import {kit,cresc,swell,fall} from './score_kit.mjs';
export function music5(len=30.6){ const K=kit(len,5881),{S,mel,hn,lowbr,top,pad,roll,hit,groove,deep,strings,spic,brass,solo,choir,piano,drum,taiko,metal,cymbal,sub,braam,riser}=K; const b=.6,s=.15,TR=[0,2,4,0,3,4,0,2],SK=[1,0,.5,.8,0,.5,.9,0,.4,1,.6,.5];
 // I. the leg is a cliff (0-3.6): a climbing figure over the machines' theme
 cymbal(S.pr,0,1.8,1);[['Dm',0,8],['Eb',1.2,8],['Fm',2.4,8]].forEach(([c,t,n],i)=>groove(t,n,c,.92+.05*i,s,{dr:SK}));mel(hn,S.br,0,[[62,1,1],[69,1,1.02],[70,.5,1.04],[69,.5,1.02],[75,1,1.06],[74,1,1.06],[77,1,1.1]],b);mel(lowbr,S.br,.6,[[38,1.5,.7],[39,2,.75],[41,1.4,.8]],b);for(let k=0;k<24;k++)strings(S.str,k*s,.15,57+k,.16+.008*k,{at:.02,bright:.7,rel:.06,n:4});
 // II. out of its ribs (3.6-6)
 hit(3.6,'Gb',1.0,1);groove(3.6,16,'Gb',1.0,s,{dr:SK});for(let k=0;k<16;k++)strings(S.str,3.6+k*s,.14,[78,79,78,77][k%4],.26,{at:.015,bright:.95,rel:.03,n:5});hit(4.95,'A',1.1,1);mel(hn,S.br,4.95,[[69,.75,1.05],[73,.9,1.1]],b);roll(5.55,.45,.8);
 // III. between two closing doors (6-8.4): time stretches
 for(const m of[38,50])strings(S.lo,6,1.95,m,.5,{at:.3,bright:.3});for(const m of[62,65,69,72])choir(S.ch,6,1.92,m,.55,'ah',{at:.4,shape:cresc,rel:.03});solo(S.so,6.1,1.8,81,.6,{at:.4,shape:swell});drum(S.pr,6.3,.8,{f:44,d:1.4});drum(S.pr,6.9,.9,{f:44,d:1.4});drum(S.pr,7.35,1,{f:46,d:1.2});drum(S.pr,7.65,1.05,{f:48,d:1});for(let k=0;k<13;k++)piano(S.so,6.1+k*.14,86+[0,3,7,12][k%4],.16+.01*k,1.4,k%2?.5:-.5);riser(S.pr,7.0,.93,1,{p0:147,oct:2});deep(7.95,1.35,1.6);metal(S.pr,7.95,1.2,{f:294,d:3,k:1});
 // IV. the slap (8.4-10.8)
 groove(8.4,9,'Ebm',.92,s,{dr:SK});for(let k=0;k<8;k++)lowbr(S.br,8.4+k*.18,.16,39+k,.7+.05*k);riser(S.pr,8.9,1.05,1,{p0:98,oct:2});deep(10.0,1.55,2);braam(S.br,10.0,.75,1.3,25);for(const m of[74,75,81,82])strings(S.str,10.02,.75,m,.32,{at:.01,bright:.9,shape:fall,rel:.2});
 // V. the line catches (10.8-13.2): the theme swings up and in
 strings(S.str,10.8,.58,88,.2,{at:.05,shape:fall,bright:.4});hit(11.4,'Bb',1.15,1);pad(11.4,.9,'Bb',.95,{ch:1.1,br:1});pad(12.3,.88,'C',1.0,{ch:1.1,br:1});groove(11.4,12,'Bb',.9,s,{up:12});mel(top,S.br,11.4,[[70,.5,1.05],[74,1,1.12],[76,.5,1.12],[79,.95,1.18]],b);cymbal(S.pr,12.4,.78,1,{swell:1});
 // VI. a cathedral that turns (13.2-16.2)
 sub(S.lo,13.2,2.2,.9,60,26);for(const[m,d]of[[38,0],[50,0],[57,.15],[62,.3],[66,.45],[69,.6],[74,.75],[78,.9]])choir(S.ch,13.2+d,2.9-d,m,.5,'ah',{at:.5,rel:.3,shape:swell});for(const m of[38,45,50])strings(S.lo,13.2,2.9,m,.5,{at:.6,bright:.25});[62,66,69,73,74,78,81,85,86,85,81,78].forEach((m,k)=>piano(S.so,13.5+k*.2,m+12*(k%3===2),.24,2.6,k%2?.6:-.6));mel(lowbr,S.br,14.4,[[50,1,.5],[43,1,.55],[42,1,.62]],b);for(let k=0;k<6;k++)metal(S.pr,13.4+k*.45,.35,{f:196*[1,1.5,1.33][k%3],d:2.6,k:1,pan:k%2?.7:-.7});
 // VII. three on a bridge (16.2-21): beat .45
 const q=.1125;roll(16.2,.4,.9);[['Dm',16.6,4],['Dm',17.05,8],['F',17.95,4],['Gm',18.4,4],['Bb',18.85,5],['C',19.45,9],['A',20.45,5]].forEach(([c,t,n],i)=>{groove(t,n,c,1.0+.03*i,q,{up:i>3?12:0});if(i)hit(t,c,1+.03*i,i===4||i===6);});mel(top,S.br,17.05,[[62,1,1.02],[69,1,1.06],[70,1,1.08],[74,1.2,1.12],[77,1.1,1.14],[76,1.1,1.16],[81,1.15,1.22]],.45);
 // VIII. a small star (21-23.4)
 for(const[m,d]of[[74,0],[81,.2],[86,.4],[90,.6],[93,.8]])strings(S.str,21+d,2.5-d,m,.2,{at:.5,bright:.2,n:6});for(const m of[62,66,69,74])choir(S.ch,21.1,2.2,m,.45,'oo',{at:.7,rel:.3});mel(solo,S.so,21.3,[[62,.75,.8],[69,.75,.9],[70,.75,.95],[69,1.1,.9]],b);sub(S.lo,21,1.8,.6,55,30);piano(S.so,21.0,50,.8,3.4);piano(S.so,22.2,57,.6,3);
 // IX. it will not be cut (23.4-25.8)
 groove(23.4,6,'Dm',.85,s);riser(S.pr,23.6,.8,.9,{p0:196,oct:1});deep(24.45,1.35,1.4);braam(S.br,24.45,.4,1.1,26);for(const m of[69,70,75,76])strings(S.str,24.5,1.2,m,.3,{at:.02,shape:fall,bright:.8});mel(lowbr,S.br,24.75,[[38,.6,.7],[31,.6,.7],[30,.5,.75]],b);drum(S.pr,25.05,.9,{f:40,d:1.4});drum(S.pr,25.5,1,{f:40,d:1.4});
 // X. hold on (25.8-30): one chord that refuses to end
 for(const[m,t]of[[38,25.8],[45,25.8],[50,25.8],[57,26.4],[62,26.4],[66,27.0],[69,27.0],[74,27.6],[78,27.6],[81,28.2],[86,28.2]]){strings(m<52?S.lo:S.str,t,29.22-t,m,.46,{at:.3,shape:cresc,bright:.75,rel:.02});if(m>49&&m<82)choir(S.ch,t,29.22-t,m,.62,'ah',{at:.3,shape:cresc,rel:.02});}mel(hn,S.br,25.8,[[62,1,.8],[69,1,.9],[71,1,1.0],[69,.5,1.0],[74,1,1.12],[76,.6,1.15],[78,.6,1.25]],b);let t=25.8,d=.6;while(t<29.1){taiko(S.pr,t,.55+.75*(t-25.8)/3.3,6,{f:52});t+=d;d=Math.max(.075,d*.88);}riser(S.pr,27.2,2.0,1.2,{p0:147,oct:3});cymbal(S.pr,28,1.2,1.3,{swell:1});
 // white: a single far note, then part six
 deep(29.2,.9,1.4);strings(S.str,29.25,1.2,86,.16,{at:.1,bright:.15,n:4,rel:.4});strings(S.str,29.25,1.2,93,.12,{at:.2,bright:.15,n:4,rel:.4});
 return S; }
