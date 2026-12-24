import R from './ed.mjs';
// duel: bigger shove, head follows late
R('js/shots3.mjs',[["let ls=0,le=0,rs=0,re=0,tw=0;","let ls=0,le=0,rs=0,re=0,tw=0,hs=0,he=0;"],
["re+=a*(1.45-m);","re+=a*(1.45-m);{const w=Math.max(0,u-.07),l=Math.min(1,w/.06)*Math.exp(-w*5.5)*B*1.45;hs+=l*m;he+=l*(1.45-m);}"],
["const jolt=(P,l,r,s)=>{","const jolt=(P,l,r,s,q=r)=>{"],["P.head=[P.head[0]-6*l+13*r,","P.head=[P.head[0]-6*l+9*r-17*(q-r),"],
["jolt(Hs,ls,rs,1);jolt(He0,le,re,-1);if(o.hs!==0){F=mm(F,T(0,0,-.13*rs));G=mm(G,T(0,0,-.13*re));}","const hs1=o.hs!==0;jolt(Hs,ls,rs,1,hs1?hs:rs);jolt(He0,le,re,-1,hs1?he:re);if(hs1){F=mm(F,T(0,0,-.21*rs));G=mm(G,T(0,0,-.21*re));}"]]);
// 45: dust breaks out of the wall on the hit frame; 46 keeps a thin layer
R('js/shots4.mjs',[["...impact({t:105.4,p:add(s.P(105.4),[0,-2.6,-.4]),R:5.5,n:16,h:.55,sigma:1.0,life:2.6,seed:45,alb:[.25,.205,.17]},tt)]",
"...dustRing({t:105.375,p:add(s.P(105.4),[.5,-1.0,.5]),puffs:1,vary:1,n:34,R:4.6,s:.62,k:9,up:1.1,life:2.4,sigma:3.2,alb:[.27,.22,.18],seed:45},tt),...dustRing({t:105.385,p:add(s.P(105.4),[.4,-2.4,-.2]),puffs:1,vary:1,n:30,R:6.4,s:.95,k:6,up:.8,life:2.8,sigma:2.0,alb:[.25,.205,.17],seed:145},tt),...impact({t:105.4,p:add(s.P(105.4),[0,-3.4,-.4]),R:6.5,n:16,h:.7,sigma:1.0,life:2.6,seed:46,alb:[.25,.205,.17]},tt)]"],
["ex:[...ex,...sword(swordInHand(s.H(t)),{noBlade:true,e:1+2*ch,SH})]","ex:[...ex,...s.db.out(t),...sword(swordInHand(s.H(t)),{noBlade:true,e:1+2*ch,SH})]"],
["cape(s,s.H,{wind:t=>[1.5,.6,-3],seed:2});},","cape(s,s.H,{wind:t=>[1.5,.6,-3],seed:2});s.db=new Debris({t:105.4,n:70,p:add(s.P(105.4),[.6,-.3,.4]),spread:[1.0,1.4,.8],d:[-.35,.3,-1],sp:1.5,v:[3,13],s:[.04,.34],meshes:RUB45,seed:451,life:3,mat:'city',floor:0});},",1],
["R:5,n:9,h:.4,sigma:.42,life:2.0","R:6,n:14,h:.5,sigma:.75,life:2.2"],
["aper:.0085,focus:1.80-.10*(t-111.1)","aper:.0135,focus:1.80-.10*(t-111.1)"],
[" add_('45_fist'"," const RUB45=[0,1,2,3,4,5,6].map(i=>'rub'+i);\n add_('45_fist'"]]);
// 69: cheeks and lower lids rise with the smile
R('js/head.mjs',[["d=smin(d,ell(ax-.0345,q[1]+.0245,q[2]-.0600,.0140,.0110,.0110),.012);","{d=smin(d,ell(ax-.0340,q[1]+.0225,q[2]-.0625,.0150,.0115,.0120),.010);d=smin(d,ell(ax-.0325,q[1]+.0098,q[2]-.0690,.0135,.0040,.0050),.005);}"],["dep:'v48_'+k+sx","dep:(sx==='s'?'v49_':'v48_')+k+sx"]]);
// 12b: broken, taller dust
R('js/shots.mjs',[["...impact({t:fT,p:[0,.2,8],R:15,n:22,seed:19,sigma:.9},tt)","...impact({t:fT,p:[0,.2,8],R:15,n:14,seed:19,sigma:.9},tt),...[[-7,9,1.5,4.2],[-2.5,7,2.1,6.4],[5,8,1.8,5.0],[9.5,11,2.3,7.2]].flatMap(([x,z,q,v],i)=>dustRing({t:fT+.02*i,p:[x,.4,z],puffs:1,vary:1,n:7,R:2.4*q/1.8,s:q*.62,k:4,up:v,life:2.2,sigma:2.4,seed:190+i*7},tt))"]]);
