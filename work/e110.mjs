import R from './ed.mjs';
R('js/film_core.mjs',[["(t>=233.5&&t<239)","(t>=233.4&&t<239)"]]);
R('js/shots4.mjs',[["const T0=232,TH=233.5,","const T0=231.9,TH=233.4,"],["add_('42r_rescue',T0,T0+2.7,","add_('42r_rescue',231.5,234.6,"],["['42r_rescue',232,234.7]","['42r_rescue',231.5,234.6]"],
["{const go=Math.max(0,t-Tf-.12),sp=go*2.5;const tn=ss(Tf+.02,Tf+.30,t);","{const go=0,sp=0,tn=0;"],
["M:mul3(T(s.p0[0]+.10*xx,Math.max(.07,y),s.p0[2]-2.35*xx),RX(-520*xx),RZ(340*xx))","M:mul3(T(s.p0[0]-.12*xx,Math.max(.09,y),s.p0[2]-3.05*xx),RY(180),RX(-300*xx),RZ(200*xx),S(1.25))"],
["y=s.p0[1]+3.0*x-4.9*x*x,b=y<.07;const xx=b?.93:x","y=s.p0[1]+3.1*x-4.9*x*x,b=y<.09;const xx=b?.95+.10*(1-Math.exp(-(x-.95)*6)):x"],
["[TH,4.3,'s'],[T0+2.7,3.7]","[TH,4.3,'s'],[TH+.35,3.6,'s'],[T0+2.7,2.3,'s']"],
["mul([26,20,15],ss(TH,TH+.5,t))","mul([44,35,27],ss(TH,TH+.3,t))"],
["{t:TH+.1,dur:1.1,n:900","{t:TH,dur:.05,n:700,p:s.p0,d:[.5,.7,-.6],sp:.8,v:[2,9],life:[.2,.7],c:[40,24,10],r:.007,seed:8,spread:.06},{t:TH+.1,dur:1.1,n:900"]]);
R('js/head.mjs',[["+.004*cl((cos(a)+.02)/.10,0,1)*cl((.26-cos(a))/.12,0,1)",""],["dep:'v24'","dep:'v25'"],["h2(c,33)<edge*(.62+.22*tmp)","h2(c,33)<edge*(.62-.30*tmp)"]]);
// sound: the inserted stretch is no longer a copy; it is the same air played backwards, dulled and ducked, with its own steps, strike and plate
R('work/extend.mjs',[["let k=0;for(let i=0;i<N;i++){","const KR=5,mi=[0,0],m2=[0,0];const fall=[102.32,102.55,102.78,103.01,103.22];const foley=T=>{if(T<102.2||T>105.4)return 0;let v=0;for(const a of fall)if(T>a){const y=T-a;v+=.20*Math.exp(-y*30)*Math.sin(6.2832*(70*y+1.1*(1-Math.exp(-y*60))))+.05*Math.exp(-y*55)*rn();}const y=T-cl0;if(y>0){v+=.34*Math.exp(-y*26)*rn()+.42*Math.exp(-y*5)*Math.sin(6.2832*(41*y+5*(1-Math.exp(-y*18))));v+=.05*Math.exp(-y*1.6)*Math.sin(6.2832*(31*y));}return v*32768;};\nlet k=0;for(let i=0;i<N;i++){"],
["gr+=clang(T)+breath(T);","gr+=clang(T)*2.6+foley(T)+breath(T);"],
["let v=g(base,c);","let v=g(base,c);{const[a,q]=J[KR],s0=a+off[KR],y=i-s0;if(y>=0&&y<q){const w=g(2*a-q-base-1+0,c);mi[c]+=(w-mi[c])*.085;m2[c]+=(mi[c]-m2[c])*.085;const e=Math.min(1,y/(.12*SR));v=w*(1-e)+m2[c]*1.0*e;const z=(q-y)/(.16*SR);if(z<1){const u=1-z;v=v*Math.cos(u*Math.PI/2)+g(a-(q-y),c)*Math.sin(u*Math.PI/2);}}}"],
["if(nx<X){","if(nx<X&&k!==KR){"],
["[[104.585,.30],[104.70,.17],[104.79,.09]]","[[104.55,.75],[104.655,.45],[104.74,.30],[104.80,.18]]"]]);
