import R from './ed.mjs';
R('js/world.mjs',[["if(o.part>=6)am('rcoat'","if(o.part>=6||o.part===1||!o.part)am('rcoat'"],["if(o.part>=6)kidParts(P)","if(o.part>=6||o.part===1||!o.part)kidParts(P)"]]);
R('js/shots.mjs',[
// the child in the yellow coat, the one who finds the shard and stands beside the soldier at the end
["const runners=(t,n=26)=>","const yel=(x,z,ry,step,hx,hy,s=1)=>({hood:1,mesh:'cr7'+(step<0?1:Math.floor((((step%1)+1)%1)*6)%6),mat:'rcoat',M:mul3(T(x,step<0?0:.04*Math.abs(Math.sin(step*6.283)),z),RY(ry),S(s)),seed:3,hx,hy}); const runners=(t,n=26)=>"],
["ex:[...GATE(0,o),...runners(t),","ex:[...GATE(0,o),...runners(t).filter(q=>!(Math.abs(q.M[3]-.62)<.75&&q.M[11]<-38&&q.M[11]>-54)),yel(.62,-42.5,-6,-1,-12,4),"],
["ex:[...GATE(0,o),...flee(t),","ex:[...GATE(0,o),...flee(t).filter(q=>!(Math.abs(q.M[3]-.98)<.62&&q.M[11]>-21&&q.M[11]<-10)),yel(.98,key([[208,-17.9],[208.7,-18.5,'o'],[210.4,-18.5]],t),key([[208,176],[208.5,176],[208.95,-14,'s'],[210.4,-10]],t),t<208.7?(t-208)*2.2:-1,-10,key([[208,0],[208.9,0],[209.4,-8,'s'],[210.4,-4]],t)),"],
["ex:[...GATE(0,o),...joy(t).filter(q=>q.M[11]>cam.p[2]+8.5),","ex:[...GATE(0,o),...joy(t).filter(q=>q.M[11]>cam.p[2]+8.5&&!(Math.abs(q.M[3]-.55)<.6&&q.M[11]<-24)),yel(lerp(.72,.42,ss(28.5,30,t)),-41+4.4*(t-28.5),-2,(t-28.5)*2.5,-8,-4),"]]);
