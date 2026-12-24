import R from './ed.mjs';
R('js/shots3.mjs',[
// hands apart and clear of the helmet: one high, one low; the back stays straighter so the arms show
["pelR:[10+14*f-30*st,0,0],spine:[8+20*f-44*st,0,0],chest:[0,0,0],head:[-8-10*f-30*st,0,0]","pelR:[10+4*f-20*st,0,0],spine:[8+4*f-28*st,10*f*(1-st),0],chest:[0,0,0],head:[-8-4*f-20*st,0,0]"],
["swordAt(add(lo,[-.32-.4*st-.36*f,.25*st,-.1])","swordAt(add(lo,[-.32-.4*st-.10*f*(1-st),.25*st+.34*f*(1-st),-.1+.22*f*(1-st)])"],
["swordAt(add(lo,[.32+.4*st-.72*f*(1-st),.25*st,-.1])","swordAt(add(lo,[.32+.4*st-.30*f*(1-st),.25*st-.36*f*(1-st),-.1+.30*f*(1-st)])"],
["vlerp([-.90,.25,.40],[-.22,.34,.92],f)","vlerp([-.90,.25,.40],[-.20,.42,.88],f)"],
["vlerp([-.92,-.12,.36],[-.12,.06,.98],f)","vlerp([-.92,-.12,.36],[-.30,-.10,.95],f)"],
["const slack={...H0,armL:{sh:[-44,0,52],el:22,h:'open'},armR:{sh:[-44,0,52],el:22,h:'open'}};","const d2=ss(85.42,85.88,t);if(d2<1){/* the arms sink from where the blades left them */const lo2=(M,sd)=>{const h=vlerp([M[3],M[7],M[11]],xp(G,[sd*.36,.74,.20]),d2);const dr=norm(vlerp([M[0],M[4],M[8]],xv(G,[sd*.12,-.9,.42]),d2));return swordAt(h,dr,[0,1,.01]);};const HB=pkey([[0,H0],[1,{...H0,pel:[0,.70,0],pelR:[8,0,0],spine:[8,0,2],head:[14,0,4]}]],d2);return{H:armed(HB,lo2(A,-1),lo2(B,1))};}const slack={...H0,pel:[0,.70,0],pelR:[8,0,0],spine:[8,0,2],head:[14,0,4],armL:{sh:[-14,0,18],el:18,h:'open'},armR:{sh:[-14,0,18],el:18,h:'open'}};"],
["const k2=ss(85.42,85.98,t,'i');","const k2=ss(85.88,86.3,t,'i');"]]);
R('js/shots5.mjs',[["[148.3,.36,'s'],[150,.33]]","[148.3,.36,'s'],[149.2,.33],[150,.13,'s']]"],["Math.min(.62,((t-149.2)/.8)**2*2.2)","((t-149.2)/.8)**2*.6"],
["r:1,e:mul([700,290,90],k)}","r:1,e:mul([1500,640,210],t>HT5?Math.exp(-(t-HT5)*2):0)}"]]);
R('js/shots6.mjs',[["(1-(t-150)/.5)**2*2.6)","(1-(t-150)/.5)**2*.8)"]]);
R('js/shots.mjs',[["[27.48,.0],[27.64,.50,'s'],[27.78,.46],[28.0,.46],[28.3,.60,'s']","[27.86,.0],[28.10,.40,'s'],[28.32,.60,'s']"]]);
R('js/shots4.mjs',[["spread:1.4}],vols:tt=>fires(tt),flash:t>105.4","spread:1.4}],vols:tt=>[...fires(tt),...impact({t:105.4,p:s.P(105.4),R:5,n:12,h:1.1,sigma:.8,life:2.6,seed:45,alb:[.42,.42,.45]},tt)],flash:t>105.4"]]);
