// THE BREACH: score. local time = film time - 90
import {kit,cresc,swell,fall} from './score_kit.mjs';
export function music4(len=30.6){ const K=kit(len,4711),{S,mel,hn,lowbr,top,pad,roll,hit,groove,deep,strings,spic,brass,solo,choir,piano,drum,taiko,metal,cymbal,sub,braam,riser}=K; const b=.6,s=.15;
 // I. over the wall (0-3): how many there are
 strings(S.lo,0,3.1,26,.8,{at:.25,bright:.35,n:8});strings(S.lo,0,3.1,38,.55,{at:.3,bright:.4});mel(lowbr,S.br,.0,[[38,1.25,.85],[31,1.25,.92],[30,1.25,1.0],[31,1.25,1.05]],b);for(let k=0;k<20;k++){const a=[1,0,.4,.6,0,.5][k%6];if(a)taiko(S.pr,k*s,.65*a*(.8+.015*k),k%6?3:6,{f:k%6?66:48});}for(const m of[62,63,69])choir(S.ch,.3,2.7,m,.42,'oo',{at:.9,shape:cresc,rel:.05});for(let k=0;k<20;k++)spic(S.str,k*s,[50,50,57,50,51,50][k%6],.32+.02*k,{pan:k%2?.4:-.4});cymbal(S.pr,2.2,.8,.8,{swell:1});
 // II. the last ones out (3-5.4): running, and the foot at 4.2
 groove(3,8,'Dm',.72,s);strings(S.str,3,1.18,74,.3,{at:.3,shape:cresc,bright:.7,rel:.02});strings(S.str,3,1.18,75,.3,{at:.3,shape:cresc,bright:.7,rel:.02});deep(4.2,1.05,1.4);braam(S.br,4.2,.7,1.0,26);mel(solo,S.so,4.5,[[62,.5,.8],[69,.5,.9],[70,.5,1]],b);strings(S.str,4.5,.9,69,.45,{at:.1,shape:cresc,bright:.8,rel:.02});roll(4.8,.6,.8);
 // III. under it, and through the ankle (5.4-9)
 cymbal(S.pr,5.4,1.6,.9);groove(5.4,8,'Gm',.95,s);mel(hn,S.br,5.4,[[67,1,.95],[70,.8,1.0]],b);riser(S.pr,6.1,.55,.7,{p0:220,oct:1});hit(6.72,'A',1.15,1);for(const m of[69,70,76,82])strings(S.str,6.72,.75,m,.35,{at:.02,bright:.9,shape:fall,rel:.2});
 for(let k=0;k<9;k++){const t=7.45+k*.105;brass(S.br,t,.13,57-k*2,.65+.03*k,{n:4});brass(S.br,t,.13,45-k*2,.6+.03*k,{n:4});}riser(S.pr,7.5,.9,.7,{p0:120,oct:1});deep(8.5,1.35,2);braam(S.br,8.5,.55,1.25,25);
 // IV. one take, five kills (9-13.8): beat .45, a step up at every blow
 roll(9.0,.3,.9);const q=.1125;[['Dm',0],['F',0],['Gm',0],['Bb',0],['C',0]].forEach(([c],i)=>{const t=9.75+.9*i;groove(t,i===4?4:8,c,1.0+.04*i,q,{up:i>2?12:0});hit(t,c,1.0+.05*i,i===0||i===4);});groove(9.3,4,'A',.95,q);
 mel(top,S.br,9.75,[[62,1,1],[69,1,1.04],[70,.5,1.05],[69,.5,1.03],[65,1,1.05],[74,1,1.1],[75,.5,1.1],[74,.5,1.1],[77,1,1.15],[76,1,1.18]],.45);
 // V. the fist (13.8-16.2)
 riser(S.pr,13.85,.5,.8,{p0:147,oct:1.2});taiko(S.pr,14.36,1.5,9,{f:42});braam(S.br,14.36,.6,1.15,26);strings(S.lo,14.45,.95,26,.7,{at:.1,shape:cresc,rel:.02});for(const m of[62,63,68,69])strings(S.str,14.5,.9,m+12,.24,{at:.2,shape:cresc,bright:.5,rel:.02});solo(S.so,14.55,.82,74,.6,{at:.2,shape:cresc,rel:.03});
 deep(15.4,1.2,1.2);for(let k=0;k<12;k++)piano(S.so,15.4+k*.035,[86,93,98,90,105,86,102,93,98,110,90,105][k],.5-.02*k,1.6,k%2?.6:-.6);pad(15.4,.8,'D',.95,{ch:1,br:1,chu:12});mel(hn,S.br,15.4,[[69,.67,1.1],[74,.67,1.15]],b);
 // VI. its own fire (16.2-19.2)
 roll(16.2,.75,1);riser(S.pr,16.2,.75,1,{p0:147,oct:2});sub(S.lo,16.95,2.0,1.1,80,34);cymbal(S.pr,16.95,2.2,1.2);[['Bb',16.95],['C',17.55],['D',18.15]].forEach(([c,t],i)=>{pad(t,i===2?1.02:.6,c,1.05,{ch:1.1,br:1.1,chu:12});groove(t,i===2?4:4,c,1.0,s,{up:12});});for(let i=0;i<9;i++)taiko(S.pr,17.03+i*.2075,.9+.05*i,5,{f:50+3*(i%3)});mel(top,S.br,16.95,[[74,1,1.15],[76,1,1.18],[78,.75,1.2],[81,.9,1.25]],b);
 // VII. they stop (19.2-22.2): the floor holds its breath
 strings(S.str,19.2,2.9,93,.12,{at:.6,bright:.12,n:4,rel:.1});strings(S.str,19.6,2.5,94,.08,{at:1.2,bright:.12,n:4,rel:.1});piano(S.so,19.5,50,.7,3);piano(S.so,20.25,51,.6,2.6);drum(S.pr,21.0,1.4,{f:32,d:2.2});sub(S.lo,21.0,1.4,1.2,60,22);drum(S.pr,21.9,1.6,{f:30,d:2.4});sub(S.lo,21.9,1.6,1.35,60,20);choir(S.ch,21.0,1.2,50,.35,'oo',{at:.6,shape:cresc,rel:.02});choir(S.ch,21.0,1.2,51,.35,'oo',{at:.6,shape:cresc,rel:.02});
 // VIII. taller than the wall (22.2-25.8): the machines' theme, one note to a breath
 [[38,'Dm'],[31,'Gm'],[30,'Gb'],[31,'Ebm']].forEach(([m,c],i)=>{const t=22.2+.9*i,v=.82+.13*i;lowbr(S.br,t,.88,m,v*1.1);lowbr(S.br,t,.88,m+12,v);braam(S.br,t,.5,v*.75,m-12<24?m:m-12);taiko(S.pr,t,v*1.2,9,{f:42});taiko(S.pr,t+.6,v*.7,5,{f:50});sub(S.lo,t,.9,v,70,26);pad(t,.9,c,.62*v,{ch:1.15,chu:0,at:.12});metal(S.pr,t,.8*v,{f:92,d:2.4,k:1.6});});for(const m of[74,75,80,81])strings(S.str,24.0,1.78,m,.28,{at:.6,shape:cresc,bright:.7,rel:.02});riser(S.pr,24.9,.9,1,{p0:110,oct:2});
 // IX. and the wall is gone (25.8-27.6)
 choir(S.ch,25.85,.36,86,.5,'ah',{at:.05,rel:.02});deep(26.25,1.6,2.2);braam(S.br,26.25,.9,1.3,25);for(const[m,d]of[[74,0],[73,.18],[70,.36],[69,.54],[65,.72],[62,.9]])choir(S.ch,26.4+d,.42,m,.55,'ah',{at:.06,rel:.3});strings(S.lo,26.4,1.5,26,.7,{at:.2,shape:fall,rel:.4});
 // X. one small figure (27.6-30)
 for(let k=0;k<16;k++)spic(S.str,27.6+k*s,[50,57,62,57][k%4],.26+.04*k,{pan:k%2?.35:-.35});mel(solo,S.so,27.6,[[62,1,.8],[69,1,.9],[70,1,1.0],[69,.96,1.05]],b);for(const[m,t]of[[57,28.2],[62,28.8],[64,29.4]])strings(S.str,t,30.05-t,m,.34,{at:.25,shape:cresc,bright:.6,rel:.03});mel(hn,S.br,28.8,[[57,1,.55],[64,1,.85]],b);for(let k=0;k<8;k++)taiko(S.pr,28.8+k*s,.3+.11*k,4);riser(S.pr,29.0,1.0,.8,{p0:147,oct:1.5});cymbal(S.pr,29.1,.9,1.1,{swell:1});
 return S; }
