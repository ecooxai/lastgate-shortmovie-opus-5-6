// renders every sound of the game from the film's synthesis code (../js, read only) into public/audio. node tools/build-audio.mjs [sfx] [music]
import * as Y from '../../js/synth.mjs'; import * as X from '../../js/sfx.mjs'; import {scream} from '../../js/sfx2.mjs'; import {titanVoice} from '../../js/sfx4.mjs'; import {kit,cresc,swell,fall} from '../../js/score_kit.mjs';
import fs from 'fs'; import {execFileSync} from 'child_process'; const {SR,Bus,metal,sub,drum,taiko,hall,reverb,noise,svf,env,biquad}=Y; const {impact,debris,whoosh,servo,step,roar,beam,hum,ignite,clink,glass,slice,rainBed,windBed,fireBed,splash,thunder,explosion,farwar}=X;
const OUT=new URL('../public/audio/',import.meta.url).pathname,TMP=new URL('../../work/g/',import.meta.url).pathname; const arg=process.argv.slice(2),want=k=>!arg.length||arg.includes(k);
const wav=(f,ch)=>{const n=ch[0].length,c=ch.length,b=Buffer.alloc(44+n*c*2);b.write('RIFF',0);b.writeUInt32LE(36+n*c*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(c,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*c*2,28);b.writeUInt16LE(c*2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*c*2,40);let p=44;for(let i=0;i<n;i++)for(let k=0;k<c;k++){b.writeInt16LE(Math.max(-1,Math.min(1,ch[k][i]))*32767|0,p);p+=2;}fs.writeFileSync(f,b);};
const enc=(a,b,kb)=>execFileSync('/opt/homebrew/bin/ffmpeg',['-y','-v','error','-i',a,'-c:a','aac','-b:a',kb+'k','-movflags','+faststart',b]);
if(want('sfx')){
 const room=hall(1.1,.008,1,5),big=hall(2.6,.02,.9,11); const list=[]; Y.reseed(20);
 // name, length, variants, peak level, reverb [ir,wet], recipe(b, variant)
 const S=(name,len,vars,pk,rv,f)=>{for(let i=0;i<vars;i++){const b=new Bus(len);f(b,i);if(rv){const w=reverb(b,rv[0]?big:room,rv[1]);b.add(w);}const m=new Float32Array(b.n);let p=0;for(let k=0;k<b.n;k++){m[k]=(b.L[k]+b.R[k])*.5;p=Math.max(p,Math.abs(m[k]));}const g=pk/(p||1),fo=SR*.06;for(let k=0;k<b.n;k++)m[k]=Math.tanh(m[k]*g*1.15)/Math.tanh(1.15)*Math.min(1,(b.n-k)/fo);let e=b.n;while(e>2000&&Math.abs(m[e-1])<.0012)e--;list.push([name,i,m.subarray(0,e)]);}};
 const W=(b,d,v,o)=>whoosh(b,0,d,v,o), sing=(b,t,v,f=880,d=1.1)=>{metal(b,t,v,{f,d,k:4});};
 S('swing',.42,4,.42,0,(b,i)=>{W(b,.30+.02*i,1,{f0:500,f1:3200+400*i,peak:.4});sing(b,.05,.25,1500+170*i,.35);});
 S('swing_h',.7,2,.6,[0,.2],(b,i)=>{W(b,.5,1,{f0:220,f1:2200,peak:.45});W(b,.36,.6,{f0:900,f1:4200,peak:.6});sing(b,.1,.4,760+90*i,.6);});
 S('swing_e',.5,3,.42,0,(b,i)=>{W(b,.38,1,{f0:180,f1:1500+200*i,peak:.5});hum(b,0,.36,1.4,92+9*i);});
 S('charged',.9,1,.5,[0,.3],b=>{ignite(b,0,.5);sing(b,0,.8,1318,.8);});
 S('guard',.4,2,.35,0,(b,i)=>{metal(b,0,.7,{f:900+120*i,d:.35,k:12});W(b,.18,.4,{});});
 S('block',.8,3,.7,[0,.25],(b,i)=>{impact(b,0,.6,{d:.5,f0:4200,k:12,dk:9,s0:150,s1:60});metal(b,0,1.4,{f:520+70*i,d:.7,k:6});});
 S('parry',1.3,2,.85,[1,.3],(b,i)=>{impact(b,0,.6,{d:.4,f0:6000,k:14,dk:10,sub:.7});metal(b,0,2,{f:1180+140*i,d:1.2,k:3});metal(b,.008,1.3,{f:1770,d:1,k:3.4});glass(b,.02,.3,.3);});
 S('perfect',1.5,1,.6,[1,.5],b=>{W(b,.5,.8,{f0:300,f1:5000,peak:.25});for(const[f,t]of[[1174,0],[1760,.05],[2349,.1]])metal(b,t,.5,{f,d:1.3,k:2.4});sub(b,0,.9,.5,120,40);});
 S('dodge',.4,3,.4,0,(b,i)=>{W(b,.32,1,{f0:280,f1:1500+250*i,peak:.35});});
 S('jump',.4,2,.3,0,(b,i)=>{W(b,.28,1,{f0:220,f1:900+200*i,peak:.3});servo(b,0,.2,.4,130,220);});
 S('land',.5,2,.42,0,(b,i)=>{impact(b,0,.6,{d:.4,f0:900,k:12,dk:10,s0:90,s1:45});splash(b,.02,.5,0);clink(b,.03,.12,0);});
 S('land_e',.8,2,.55,[0,.2],(b,i)=>{impact(b,0,.8,{d:.6,f0:1300,k:9,dk:7,debris:.4});metal(b,.01,.8,{f:170+20*i,d:.6,k:6});});
 S('leap',.9,2,.6,[0,.2],(b,i)=>{W(b,.7,1,{f0:200,f1:3000,peak:.3});ignite(b,0,.25);});
 S('storm_up',1.6,1,.75,[1,.4],b=>{Y.riser(b,0,1.1,1,{p0:220,oct:2});for(let k=0;k<9;k++)metal(b,.1+k*.1,.4,{f:900*2**(k/9),d:.5,k:6});ignite(b,0,.6);});
 S('storm',2.2,1,.95,[1,.4],b=>{explosion(b,.02,.6);glass(b,0,1,.9);ignite(b,0,1);for(let k=0;k<8;k++)whoosh(b,.05+k*.07,.4,.5,{f0:600,f1:4000});});
 S('ignite',1.2,2,.4,[0,.2],(b,i)=>ignite(b,0,.7));
 S('step',.24,6,.3,0,(b,i)=>{impact(b,0,.4,{d:.16,f0:1100+160*i,k:24,dk:24,s0:100,s1:60,sub:.5});splash(b,.005,.45,0);if(i%2)clink(b,.02,.06,0);});
 S('thud',.7,2,.55,0,(b,i)=>{impact(b,0,.9,{d:.6,f0:800,k:8,dk:7});metal(b,.02,.6,{f:240+40*i,d:.5,k:8});clink(b,.12,.2,0);});
 S('hurt',.6,3,.7,0,(b,i)=>{impact(b,0,1,{d:.5,f0:2200-300*i,k:9,dk:8});metal(b,0,.9,{f:330+50*i,d:.5,k:9});});
 S('slam',1.3,2,.85,[0,.25],(b,i)=>{impact(b,0,1,{d:1.1,f0:2600,k:6,dk:4,debris:.8});metal(b,.01,.6,{f:140+20*i,d:.9,k:4});});
 S('slam_big',2.4,2,1,[1,.25],(b,i)=>{impact(b,0,1.2,{d:2.2,f0:3400,k:4,dk:2.4,s0:120,s1:26,debris:1.5});metal(b,.01,.8,{f:92,d:1.8,k:2.6});});
 S('hit',.45,5,.72,0,(b,i)=>{impact(b,0,.8,{d:.3,f0:3600+300*i,k:15,dk:13,s0:140,s1:60});metal(b,0,1.1,{f:640+110*i,d:.4,k:10});const n=noise(.2);svf(n,u=>7000*Math.exp(-u*14)+900,2,'bp');env(n,u=>Math.exp(-u*20));b.mono(n,0,.5);});
 S('hit_h',.9,3,.88,[0,.2],(b,i)=>{slice(b,0,.7);impact(b,0,1.1,{d:.7,f0:3200,k:8,dk:6,s0:130,s1:42});metal(b,0,1,{f:420+60*i,d:.8,k:6});});
 S('hit_big',1.6,2,.96,[1,.25],(b,i)=>{slice(b,0,.8);impact(b,0,1.3,{d:1.4,f0:4200,k:5,dk:3.4,s0:130,s1:30,debris:.8,stone:0});metal(b,0,1.2,{f:210+40*i,d:1.4,k:3});});
 S('kill',1.4,3,.9,[0,.25],(b,i)=>{impact(b,0,1,{d:1.1,f0:4600,k:6,dk:4,s0:120,s1:32,debris:1,stone:0});for(let k=0;k<7;k++)clink(b,.1+Y.rnd()*.7,.3,0);servo(b,.05,.5,.8,420-60*i,50);});
 S('tell',.55,1,.5,[0,.2],b=>{metal(b,0,.8,{f:1567,d:.5,k:7});metal(b,.05,.5,{f:2093,d:.4,k:8});});
 S('tell_red',.8,1,.62,[0,.3],b=>{metal(b,0,.9,{f:554,d:.7,k:5});metal(b,.0,.9,{f:587,d:.7,k:5});hum(b,0,.5,1.8,146);});
 S('break',1.5,1,.95,[1,.3],b=>{impact(b,0,1.2,{d:1.2,f0:5200,k:6,dk:3.6,debris:1,stone:0});glass(b,0,.8,.8);metal(b,0,1.6,{f:392,d:1.4,k:2.6});});
 S('glass',1.8,3,.9,[0,.25],(b,i)=>{impact(b,0,.5,{d:.5,f0:6500,k:12,dk:9});glass(b,0,1.2,1);glass(b,.06+i*.02,.8,.8);for(let k=0;k<9;k++)clink(b,.15+Y.rnd()*1.1,.35,0);});
 S('gun',.5,3,.55,0,(b,i)=>{impact(b,0,1.1,{d:.3,f0:3800+300*i,k:16,dk:12,sub:.8});impact(b,.062,.9,{d:.3,f0:3500,k:16,dk:12});impact(b,.124,1,{d:.3,f0:3700,k:16,dk:12});});
 S('rotor',1.3,1,.5,0,b=>{for(let k=0;k<13;k++)W(b,k*.1,.16,{f0:180,f1:520,peak:.4});hum(b,0,1.2,1.2,92);});
 S('shot',.6,3,.5,0,(b,i)=>{ignite(b,0,.35);W(b,.35,1,{f0:300,f1:2600,peak:.2});sub(b,0,.3,.6,190,60);});
 S('shot_hit',.6,3,.6,0,(b,i)=>{impact(b,0,.9,{d:.45,f0:3000,k:12,dk:9});const n=noise(.4);biquad(n,'hp',2600);env(n,u=>Math.exp(-u*11));b.mono(n,.01,.3);});
 S('lock',.2,1,.3,0,b=>{metal(b,0,.5,{f:1760,d:.18,k:24});metal(b,.05,.4,{f:2637,d:.14,k:26});});
 S('ui',.12,1,.25,0,b=>{metal(b,0,.5,{f:1320,d:.11,k:36});});
 S('step_big',1.9,3,.9,[1,.2],(b,i)=>step(b,0,1));
 S('crash',2.4,2,.95,[1,.2],(b,i)=>{impact(b,0,1.2,{d:2,f0:2800,k:3.6,dk:2.2,debris:1.7});metal(b,.02,1.4,{f:110+20*i,d:2,k:2});});
 S('servo_big',1.1,2,.5,[0,.2],(b,i)=>servo(b,0,1,1,70+20*i,170-30*i));
 S('horn',2.6,1,.85,[1,.4],b=>{titanVoice(b,0,2,.8,44);Y.braam(b,0,1.5,.8,26);});
 S('groan',3,1,.85,[1,.35],b=>{titanVoice(b,0,2.6,1,36);servo(b,.2,2,.7,160,40);});
 S('charge',1.5,1,.7,[0,.2],b=>{Y.riser(b,0,1.3,1,{p0:90,oct:3});hum(b,0,1.3,2,82);});
 S('beam',2.7,1,.85,[0,.15],b=>beam(b,0,2.6,1));
 S('boom',2.6,3,.96,[1,.15],(b,i)=>{impact(b,0,1.3,{d:2.2,f0:4600-600*i,k:3,dk:1.9,s0:120,s1:24,crack:700});debris(b,.2,1.5,.5,0,0);});
 S('boom_big',4.4,1,1,[1,.2],b=>{const c=new Bus(5);explosion(c,.55,1);b.add(c,1,-.52);});
 S('screech',1.3,2,.6,[1,.3],(b,i)=>{scream(b,0,1.1,1,{f:300+60*i});});
 S('dive',1.4,1,.65,[0,.2],b=>{scream(b,0,1.3,.8,{f:420,dop:1});W(b,1.2,.8,{f0:300,f1:2400,peak:.7});});
 S('scream',2.4,1,.9,[1,.35],b=>{roar(b,0,2,1,96);scream(b,.05,1.7,.5,{f:260});});
 S('thunder',3.6,2,.7,[1,.2],b=>thunder(b,0,1));
 const gap=.08,N=list.reduce((s,q)=>s+q[2].length+gap*SR|0,.4*SR|0),o=new Float32Array(N),map={}; for(let i=0;i<24;i++)o[(.1*SR|0)+i]=i%2?-.9:.9; let p=.3*SR|0; for(const[n,i,m]of list){o.set(m,p);(map[n]??=[]).push([+(p/SR).toFixed(5),+(m.length/SR).toFixed(4)]);p+=m.length+(gap*SR|0);}
 wav(TMP+'sfx.wav',[o]);enc(TMP+'sfx.wav',OUT+'sfx.m4a',112);fs.unlinkSync(TMP+'sfx.wav');fs.writeFileSync(OUT+'sfx.json',JSON.stringify(map)); console.log('sfx',list.length,'sounds',(N/SR).toFixed(1)+' s');
 // beds: loops with a cross-faded seam, 12 s
 for(const[n,f]of[['rain',b=>rainBed(b,0,15,1)],['wind',b=>{windBed(b,0,15,1,260);windBed(b,0,15,.5,520);}],['war',b=>{farwar(b,.5,13,1);windBed(b,0,15,.25,180);}],['engine',b=>{hum(b,0,15,2.4,55);hum(b,0,15,1.4,82.5);windBed(b,0,15,.4,120);}]]){const b=new Bus(15);f(b);const L=12*SR,F=2*SR;const out=[b.L,b.R].map(a=>{const q=a.slice(SR*.5|0,(SR*.5|0)+L);for(let i=0;i<F;i++){const k=i/F;q[i]=q[i]*Math.sqrt(k)+(a[(SR*.5|0)+L+i]||0)*Math.sqrt(1-k);}return q;});let p=0;for(const a of out)for(const v of a)p=Math.max(p,Math.abs(v));for(const a of out)for(let i=0;i<a.length;i++)a[i]*=.7/p;const wr=out.map(a=>{const q=new Float32Array(L+SR*.4);q.set(a.subarray(L-SR*.2),0);q.set(a,SR*.2);q.set(a.subarray(0,SR*.2),L+SR*.2);return q;});wav(TMP+n+'.wav',wr);enc(TMP+n+'.wav',OUT+n+'.m4a',80);fs.unlinkSync(TMP+n+'.wav');} }
if(want('music')){
 const big=hall(3.1,.028,.9,11),b=.6,s=.15,B=2.4; const LV={str:[.95,.4],br:[.82,.34],ch:[.95,.6],pr:[.88,.26],lo:[.72,.12],so:[1.05,.55],hy:[3.6,.3]}; const peaks={};
 // len: musical length; every file carries a 4 s tail so that loops overlap by schedule
 const out=(name,len,seed,f,gain)=>{const K=kit(len+4,seed);f(K);const m=new Bus(len+4),w=new Bus(len+4);for(const k in LV){m.add(K.S[k],LV[k][0]);w.add(K.S[k],LV[k][1]);}m.add(reverb(w,big,.55));let e=0;for(let i=0;i<m.n;i++)e+=m.L[i]**2+m.R[i]**2;const rms=Math.sqrt(e/m.n/2),g=gain/rms;m.gain(()=>g);for(const a of[m.L,m.R]){for(let i=0;i<a.length;i++){const t=i/SR;a[i]=Math.tanh(a[i])*Math.min(1,(len+4-t)*1.5);}}wav(TMP+name+'.wav',[m.L,m.R]);enc(TMP+name+'.wav',OUT+name+'.m4a',88);fs.unlinkSync(TMP+name+'.wav');console.log(name,len);};
 const only=arg.filter(a=>a!=='music'&&a!=='sfx'); const O=(n,...a)=>(!only.length||only.includes(n))&&out(n,...a);
 // the soldier: D A Bb A. the machines answer upside down: D G F# G
 O('title',48,11,K=>{const{S,mel,pad,piano,solo,choir,strings,sub,drum}=K;['Dm','Bb','F','C','Dm','Gm','Bb','A','Dm','Bb'].forEach((c,i)=>pad(i*4.8,4.7,c,.42+.03*i,{at:1.2,ch:i>3?.45:0,vow:'oo',shape:swell}));mel((q,t,d,m,v)=>piano(q,t,m,v,4,.1),S.so,2.4,[[62,2,.5],[69,2,.55],[70,2,.55],[69,4,.5],[0,2],[65,2,.5],[72,2,.55],[74,2,.55],[72,4,.5],[0,2],[62,2,.5],[69,2,.55],[70,2,.6],[74,4,.6],[73,4,.5]],b);mel(solo,S.so,24,[[62,4,.5],[69,4,.6],[70,4,.65],[69,4,.6],[74,6,.7],[73,6,.6],[74,8,.6]],b);for(let i=0;i<10;i++)sub(S.lo,i*4.8,3,.35,55,34);for(let i=5;i<10;i++)drum(S.pr,i*4.8,.5,{f:42,d:2});},.10);
 O('calm',38.4,12,K=>{const{S,mel,pad,piano,solo,strings,pulse,drum}=K;['Dm','Gm','Bb','A','Dm','F','Gm','A'].forEach((c,i)=>pad(i*4.8,4.7,c,.34,{at:1.3,shape:swell}));for(let k=0;k<128;k++)if(k%8<1||k%16===11)pulse(S.hy,k*.3,.2,26+[0,5,8,7,0,3,5,7][k/16|0],.35,{hi:500,k:9});mel((q,t,d,m,v)=>piano(q,t,m,v,3.4,-.1),S.so,1.2,[[69,3,.38],[70,3,.4],[69,6,.36],[0,4],[74,3,.38],[72,3,.36],[69,6,.36],[0,4],[65,3,.36],[67,3,.38],[69,6,.36],[0,4],[64,6,.36]],b);for(let i=0;i<8;i++)drum(S.pr,i*4.8,.4,{f:44,d:1.8});},.075);
 const prog=['Dm','Dm','Bb','C','Dm','F','Gm','A','Dm','Dm','Eb','F','Gm','Bb','A','A'];
 O('combat_a',38.4,13,K=>{const{groove,S,hit,roll,cymbal}=K;prog.forEach((c,i)=>{groove(i*B,16,c,.8,s,i%8>5?{dr:[1,0,.5,.8,0,.5,.9,0,.4,1,.6,.5,.9,.6,.8,.9]}:{});});for(const t of[0,19.2])cymbal(S.pr,t,2,.7);roll(37.2,1.1,.6);},.15);
 O('combat_b',38.4,14,K=>{const{S,hn,lowbr,top,mel,pad,hit,riser}=K;mel(hn,S.br,0,[[62,2,.85],[69,2,.95],[70,2,.95],[69,2,.9],[65,2,.9],[70,2,.95],[72,3,1],[67,1,.9]],b);mel(lowbr,S.br,9.6,[[38,3,.8],[41,1,.8],[41,3,.85],[43,1,.85],[43,3,.85],[45,1,.9],[45,4,.9]],b);mel(top,S.br,19.2,[[62,2,.9],[69,2,1],[70,2,1],[75,2,1.05],[77,2,1.05],[74,2,1],[70,2,1],[69,2,1],[70,2,1],[74,2,1.05],[73,4,1.1],[76,4,1.1]],b);prog.forEach((c,i)=>{if(i%4===3)hit(i*B+1.8,c,.8);if(i>7)pad(i*B,B*.95,c,.45,{ch:.5});});riser(S.pr,36.4,2,.6);},.12);
 const bp=['Dm','Eb','Dm','Gb','Dm','Eb','Fm','A','Dm','Eb','Gb','F','Bb','C','A','A'],SK=[1,0,.5,.8,0,.5,.9,0,.4,1,.6,.5,.9,0,.7,.6];
 O('boss_a',38.4,15,K=>{const{S,groove,hit,deep,lowbr,mel}=K;bp.forEach((c,i)=>{groove(i*B,16,c,.95,s,{dr:SK});if(i%4===0)deep(i*B,.8,1.6);if(i%2)hit(i*B+2.1,c,.8);});mel(lowbr,S.br,0,[[38,3,.8],[43,2,.85],[42,1.5,.9],[43,1.5,.9],[38,3,.8],[42,2,.85],[39,3,.9]],b);},.165);
 O('boss_b',38.4,16,K=>{const{S,top,hn,mel,choir,braam,pad,lowbr,riser}=K;for(let i=0;i<8;i++)for(const m of[62,63+(i%2)*3,69])choir(S.ch,i*B,B*.95,m,.8,i%2?'oh':'ah',{at:.12,rel:.2});for(const i of[0,4,8,12])braam(S.br,i*B,1.2,.8,26);mel(lowbr,S.br,9.6,[[38,2,.8],[43,2,.9],[42,2,.9],[43,2,.9],[45,4,1],[45,4,1]],b);mel(top,S.br,19.2,[[62,2,1],[69,2,1.05],[70,2,1.05],[69,2,1],[74,2,1.1],[73,1,1.05],[74,1,1.05],[77,4,1.15],[74,2,1.1],[76,2,1.1],[79,4,1.15],[76,4,1.15],[73,4,1.1]],b);bp.forEach((c,i)=>i>7&&pad(i*B,B*.95,c,.6,{ch:.7}));riser(S.pr,36.2,2.2,.7);},.13);
 O('victory',16,17,K=>{const{S,top,mel,pad,hit,cymbal,choir,piano,solo}=K;hit(0,'D',.9,1);cymbal(S.pr,0,3,.8);['D','Bb','C','D','G','D'].forEach((c,i)=>pad(i*2.4,2.35,c,.7-.07*i,{ch:.8-.1*i,br:i<4?.8:0,at:.1}));mel(top,S.br,0,[[62,1.5,1],[69,2.5,1.05],[70,1.5,1.05],[74,2.5,1.1],[76,2,1.1],[79,2,1.1],[78,6,1]],b);mel(solo,S.so,10.8,[[74,3,.7],[69,5,.6]],b);},.11);
 O('dead',10,18,K=>{const{S,deep,mel,solo,pad,strings,piano}=K;deep(0,.9,2);pad(0,4.6,'Dm',.5,{at:.1,shape:fall});pad(4.8,4.8,'Gm',.4,{at:1,shape:fall});mel(solo,S.so,1.2,[[69,2,.6],[70,2,.6],[69,2,.55],[62,6,.5]],b);piano(S.so,4.8,43,.5,4);},.085);
}
