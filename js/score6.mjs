// FIRST LIGHT: score. local time = film time - 150. the same four notes, at last in the major: D A B A
import {kit,cresc,swell,fall} from './score_kit.mjs';
export function music6(len=30.6){ const K=kit(len,6121),{S,mel,hn,lowbr,top,pad,roll,hit,deep,strings,spic,brass,solo,choir,piano,drum,taiko,metal,cymbal,sub,braam,riser}=K; const b=.6;
 // I. light through every seam (0-3)
 sub(S.lo,0,1.6,.7,60,28);for(const[m,d]of[[38,0],[45,0],[50,.2]])strings(S.lo,d,3.1-d,m,.6,{at:.5,shape:cresc,rel:.02,bright:.45});for(const[m,d]of[[57,.2],[62,.4],[63,.6],[69,.8],[70,1.0],[74,1.2]]){strings(S.str,d,3.05-d,m,.34,{at:.5,shape:cresc,bright:.6,rel:.02});choir(S.ch,d,3.05-d,m,.45,'ah',{at:.6,shape:cresc,rel:.02});}for(let i=0;i<9;i++)metal(S.pr,.35+i*.28,.3+.05*i,{f:330+61*(i*5%7),d:1.4,k:2,pan:rndp(i)});mel(lowbr,S.br,1.2,[[38,1.4,.7],[31,1.5,.8]],b);
 // II. it burns, and the soldier will not let go (3-6)
 pad(3,1.2,'Dm',1.0,{ch:1.2,br:.9,chu:12});pad(4.2,1.2,'Bb',1.05,{ch:1.2,br:1,chu:12});pad(5.4,.6,'A',1.1,{ch:1.2,br:1.1,chu:12});mel(top,S.br,3,[[62,1,1.05],[69,1,1.1],[70,1,1.12],[69,.5,1.08],[74,.5,1.14],[73,.96,1.18]],b);for(let k=0;k<20;k++)taiko(S.pr,3+k*.15,(k%4?.5:1)*(.8+.02*k),k%4?3:7,{f:k%4?66:50});for(let k=0;k<20;k++)spic(S.str,3+k*.15,[74,77,81,77,74,77,82,77][k%8],.6,{pan:k%2?.4:-.4});cymbal(S.pr,3,2,1);
 // III. it kneels (6-9): the machines' theme, coming apart
 deep(6,1.2,2);mel(lowbr,S.br,6.0,[[38,1.4,1.0],[31,1.3,.85],[30,1.3,.7],[31,1,.5]],b);for(const m of[62,65,69])strings(S.str,6.1,2.8,m,.4,{at:.2,shape:fall,bright:.5,rel:.2});for(const m of[50,57])choir(S.ch,6.2,2.6,m,.5,'oo',{at:.4,shape:fall,rel:.3});deep(8.5,1.3,1.6);
 // IV. it comes apart, silently (9-12): almost nothing, high and slow
 for(const[m,d]of[[74,0],[78,.4],[81,.8],[86,1.2]])strings(S.str,9+d,3.4-d,m,.17,{at:.7,bright:.15,n:5,rel:.6});for(let k=0;k<14;k++)piano(S.so,9.2+k*.2,[98,93,90,86,93,90,86,81,90,86,81,78,81,74][k],.17,2.4,k%2?.6:-.6);
 // V. ash like snow (12-15): the piano, alone
 mel((B,t,d,m,v)=>piano(B,t,m,v,3.2),S.so,12.3,[[62,1,.75],[69,1,.7],[71,1,.72],[69,1.4,.66]],b);piano(S.so,12.3,38,.5,3.4);piano(S.so,13.5,43,.45,3.2);strings(S.lo,12.3,2.8,38,.24,{at:.9,bright:.2,rel:.6});strings(S.str,12.9,2.3,57,.18,{at:.9,bright:.2,rel:.6});
 // VI. a child finds it (15-18)
 mel((B,t,d,m,v)=>piano(B,t,m,v,3),S.so,15.0,[[62,1,.7],[66,1,.68],[69,1,.74],[74,1.2,.8]],b);piano(S.so,15,43,.45,3);piano(S.so,16.2,45,.45,3);mel(solo,S.so,15.9,[[74,1,.45],[78,1,.55],[76,1.4,.6]],b);for(const[m,t]of[[55,15],[59,15.3],[62,15.6],[66,16.2]])strings(S.str,t,18.1-t,m,.24,{at:.7,bright:.28,rel:.3});metal(S.pr,16.3,.22,{f:1174,d:2.4,k:1.2});
 // VII. all of them, the same way (18-20.4)
 for(let k=0;k<16;k++)spic(S.str,18+k*.15,[62,66,69,74,78,74,69,66][k%8],.24+.025*k,{pan:k%2?.5:-.5});for(const[m,t]of[[43,18],[50,18],[59,18.3],[62,18.6],[67,19.2],[71,19.8]])strings(m<52?S.lo:S.str,t,20.45-t,m,.40,{at:.3,shape:cresc,bright:.5,rel:.05});for(const m of[62,67,71])choir(S.ch,18.6,1.82,m,.42,'ah',{at:.6,shape:cresc,rel:.05});mel(hn,S.br,18,[[62,1,.55],[69,1,.68],[71,1,.8],[74,.96,.92]],b);cymbal(S.pr,19.4,1.0,.8,{swell:1});
 // VIII. a hand in the rubble (20.4-22.8): held
 strings(S.str,20.4,1.6,81,.2,{at:.1,shape:fall,bright:.2,rel:.3});strings(S.lo,20.4,2.4,45,.4,{at:.3,shape:cresc,bright:.3,rel:.03});drum(S.pr,21.0,.55,{f:40,d:1});drum(S.pr,21.5,.65,{f:40,d:1});taiko(S.pr,22.0,1.1,7,{f:46});sub(S.lo,22.0,1.1,.9,80,30);mel(hn,S.br,22.0,[[57,.6,.75],[62,.7,.9]],b);
 // IX. alive (22.8-26.4)
 pad(22.8,1.2,'G',.62,{ch:.7,at:.25});pad(24.0,1.2,'Bm',.72,{ch:.8,at:.2});pad(25.2,1.18,'Asus',.92,{ch:1,br:.8,at:.15});mel(solo,S.so,22.8,[[62,1,.8],[69,1,.88],[71,1,.92],[69,1,.88]],b);mel(hn,S.br,24.0,[[66,1,.7],[74,1,.85],[73,.5,.9],[74,.5,.95],[76,.96,1.05]],b);for(let k=0;k<8;k++)taiko(S.pr,25.2+k*.15,.35+.1*k,4);roll(25.65,.72,.7);riser(S.pr,25.2,1.18,.7,{p0:147,oct:1});cymbal(S.pr,25.5,.9,1,{swell:1});
 // X. first light (26.4-30): home
 pad(26.4,1.9,'D',1.1,{ch:1.25,br:1.1,chu:12});sub(S.lo,26.4,2,1.0,73,37);taiko(S.pr,26.4,1.5,10,{f:46});cymbal(S.pr,26.4,3.2,1.25);mel(top,S.br,26.4,[[62,.5,1.12],[69,.5,1.16],[71,.67,1.18],[69,.33,1.12],[74,1.17,1.24]],b);for(let k=0;k<13;k++)spic(S.str,26.4+k*.15,[74,78,81,86][k%4],.7,{pan:k%2?.4:-.4});
 pad(28.3,2.2,'D',1.0,{ch:1.2,br:1.1,chu:12});taiko(S.pr,28.3,1.7,11,{f:42});sub(S.lo,28.3,2.0,1.2,73,30);cymbal(S.pr,28.3,3,1.1);mel(hn,S.br,28.3,[[62,.3,1.1],[69,.3,1.15],[74,2.6,1.2]],b);for(const m of[38,50])strings(S.lo,28.3,2.2,m,.8,{at:.05,bright:.5});
 return S; }
const rndp=i=>((i*37)%11)/5.5-1;
