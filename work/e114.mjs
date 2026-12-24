import R from './ed.mjs';
// first frame at or after a cut, everywhere
R('js/film.mjs',[["for(let i=Math.round(+(A.from||0)*FPS);i<Math.round(+(A.to||30)*FPS);i++)","const fr0=x=>Math.ceil(x*FPS-1e-4);for(let i=fr0(+(A.from||0));i<fr0(+(A.to||30));i++)"]]);
R('tools/playlist.mjs',[["const lo=Math.round(a*f),hi=Math.round(b*f)-1;","const lo=Math.ceil(a*f-1e-4),hi=Math.ceil(b*f-1e-4)-1;"]]);
R('work/preview.sh',[['$(node -p "Math.round($2*16)") $(node -p "Math.round($3*16)")','$(node -p "Math.ceil($2*16-1e-4)") $(node -p "Math.ceil($3*16-1e-4)")']]);
R('render_gpu.sh',[["Math.round($a*30)+' '+Math.round($b*30)","Math.ceil($a*30-1e-4)+' '+Math.ceil($b*30-1e-4)"]]);
R('js/shots5.mjs',[["const hits=[121.9,122.8].map((b,i)=>add(cab(U(b)),[[3.6,4.0,3.1],[-1.6,-3.6,3.0]][i]))","const hits=[122.5,122.66].map((b,i)=>add(cab(U(b)),[[3.2,2.6,3.0],[4.6,-1.2,3.0]][i]))"],
["+[121.9,122.8].reduce(","+[122.5,122.66].reduce("],["t>[121.9,122.8][i]?Math.exp(-(t-[121.9,122.8][i])*7)","t>[122.5,122.66][i]?Math.exp(-(t-[122.5,122.66][i])*7)"],["t:[121.9,122.8][i],dur","t:[122.5,122.66][i],dur"],["t:[121.9,122.8][i],p","t:[122.5,122.66][i],p"],
["[[121.3,{p:[-.40,.95,-.15],d:[-.35,-.1,-.93]}],[124.8,","[[121.3,{p:[-.40,1.05,-.10],d:[-.55,.62,-.55]}],[122.2,{p:[-.40,.95,-.15],d:[-.35,-.1,-.93]},'s'],[124.8,"],
["fov:key([[121.3,.62],[124.3,.76,'s']","fov:key([[121.3,.47],[123.0,.52,'s'],[124.4,.74,'s']"],["[127.20,add(P3,[4,15,-7]),'s'],[127.45,add(P3,[2,15.5,-6])]","[127.20,add(P3,[-5,15,-4]),'s'],[127.50,add(P3,[-7,15,-3])]"],
["[127.4,-10,'s'],[C,-2,'i'],[128.4,-2]","[127.4,-16,'s'],[C,-6,'i'],[128.4,-6]"]]);
R('js/shots4.mjs',[["rim:mul([.42,.61,.95],1+.9*u)","rim:mul([.30,.44,.68],1+.6*u)"],
["const k=key([[T0,0],[T0+.95,.10,'s'],[TH-.02,1,'i'],[T0+2.7,1]],t);","const k=key([[T0,0],[T0+.95,.10,'s'],[TH-.02,1,'i'],[TH+.78,1],[T0+2.7,.90,'s']],t);"],
["const press=t=>t<TH?0:Math.min(1,(t-TH)/.13)","const press=t=>t<TH?0:Math.min(1,(t-TH)/.13)*(1-.65*ss(TH+.74,T0+2.7,t))"],
["if(t>=TH){const y=","let PP=s.p0;if(t>=TH){const y="],["ex.push({mesh:'h_paul',mat:'hero',M:mul3(T(s.p0[0]+.12*xx","PP=[s.p0[0]+.12*xx,Math.max(.09,y),s.p0[2]-2.40*xx];ex.push({mesh:'h_paul',mat:'hero',M:mul3(T(s.p0[0]+.12*xx"],
["lights:[swordLight(d.SW,1.0,1.25),","lights:[swordLight(d.SW,1.0,1.25),{type:0,p:add(PP,[-.15,.25,-.45]),r:.08,e:mul([9,7.6,6.2],t>TH?1:0),range:1.0,nf:1},"],
["sp:[{t:TH,dur:.08,n:1900","sp:[{t:TH,dur:.62,n:420,p:tt=>{const x=tt-TH;return[s.p0[0]+.12*x,s.p0[1]+3.1*x-4.9*x*x,s.p0[2]-2.4*x];},d:[0,.2,.4],sp:1.0,v:[.2,1.4],life:[.12,.38],c:[40,20,7],r:.005,seed:9,spread:.05},{t:TH,dur:.08,n:1900"]]);
R('js/shots.mjs',[["e:[34,26,17],range:3.6","e:[70,54,34],range:3.8"]]);
R('work/extend.mjs',[["gr+=clang(T)*2.6+foley(T)+breath(T);","gr+=clang(T)*2.1+foley(T)+breath(T)+tear(T);const dip=T>103.18&&T<103.5?1-.93*Math.min(1,(T-103.18)/.16)*Math.min(1,(103.5-T)/.1):1;"],
["const clang=T=>{","// the hand is cut (135.90): a bright strike, then sheet steel tearing until 136.55; the fist lands at 137.38\nlet tp=0,tl=0;const tear=T=>{if(T<135.62||T>138.4)return 0;let v=0;const w=rn();if(T<135.92){const u=(T-135.62)/.3;tl+=(w-tl)*(.05+.35*u);v+=tl*u*u*.22;}\n const y=T-135.90;if(y>0){v+=.30*Math.exp(-y*34)*w;for(const[f,a,d]of[[431,1,6],[718,.8,7],[1163,.7,9],[1879,.6,11],[3011,.45,15],[4870,.3,22]])v+=.085*a*Math.exp(-y*d)*Math.sin(6.2832*f*y*(1-.03*y)+a*7);if(y<.68){tp+=(150+260*y+60*Math.sin(y*31))/SR;const q=1-(tp%1);const e=Math.min(1,y*14)*Math.min(1,(.68-y)*7);tl+=(w-tl)*.42;v+=e*(.20*tl*q*q+.055*Math.sin(6.2832*tp*3.0)*q+.04*Math.sin(6.2832*tp*7.1));}}\n const z=T-137.38;if(z>0)v+=.30*Math.exp(-z*6)*Math.sin(6.2832*(38*z+5*(1-Math.exp(-z*18))))+.12*Math.exp(-z*22)*w;return v*32768;};\nconst clang=T=>{"],
["Math.round((v+gr*(c?1.06:.94))*.90)","Math.round(lim((v*dip+gr*(c?1.06:.94))*.90,gr))"],
["let k=0;for(let i=0;i<N;i++){while","const lim=(x,on)=>{const a=Math.abs(x)/32768;return !on||a<.62?x:Math.sign(x)*32768*(.62+.14*Math.tanh((a-.62)/.14));};\nlet k=0;for(let i=0;i<N;i++){while"]]);
