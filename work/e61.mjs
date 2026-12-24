import R from './ed.mjs';
R('js/shots3.mjs',[
["[.32+.4*st-.30*f*(1-st),.25*st-.36*f*(1-st),-.1+.30*f*(1-st)]","[.32+.4*st+.10*f*(1-st),.25*st-.62*f*(1-st),-.1-.14*f*(1-st)]"],
["vlerp([-.92,-.12,.36],[-.30,-.10,.95],f),[.6,.05,.8],st)","vlerp([-.92,-.12,.36],[.42,-.42,-.80],f),[.55,.55,.62],st)"],
["meshes:[...RUB,'slab'],seed:120+i","meshes:RUB,seed:120+i"],
["air.legR={p:[-.16,.16+.12*v,-.40+.26*w],r:[60-22*w,0,0]};","air.legR={p:[-.16,.16+.12*v,-.40+.26*w],r:[60-22*w,0,0]};{/* at the hit the legs trail, so the sword hand has clear air round it */const q=Math.exp(-(((t-75.30)/.42)**2));const L=air.legL.p,K=air.legR.p;air.legL.p=[lerp(L[0],.20,q),lerp(L[1],.14,q),lerp(L[2],-.34,q)];air.legR.p=[lerp(K[0],-.18,q),lerp(K[1],.26,q),lerp(K[2],-.58,q)];}"]]);
R('js/shots5.mjs',[["((t-149.2)/.8)**2*.6","((t-149.2)/.8)**2*1.05"],
["vols:tt=>[...dustRing({t:HT5,p:[-12,72,Z5-5],R:20","vols:tt=>[...fireball({t:HT5,p:[-11,75,Z5-5],R:5.5,n:9,s:2.6,life:2.0,hot:.7,seed:14,e:2.2,tcol:1.3,sigma:1.6},tt),...dustRing({t:HT5,p:[-12,72,Z5-5],R:20"]]);
R('js/shots6.mjs',[["(1-(t-150)/.5)**2*.8)","(1-(t-150)/.5)**2*.42)"]]);
R('js/shots4.mjs',[["impact({t:105.4,p:s.P(105.4),R:5,n:12,h:1.1,sigma:.8,life:2.6,seed:45,alb:[.42,.42,.45]},tt)","impact({t:105.4,p:add(s.P(105.4),[0,-2.6,-.4]),R:5.5,n:16,h:.55,sigma:1.0,life:2.6,seed:45,alb:[.25,.205,.17]},tt)"],
["vols:tt=>HITS.flatMap(","vols:tt=>[...impact({t:105.4,p:add(org(s.F(106.2)),[.6,-1.6,1.4]),R:5,n:9,h:.4,sigma:.42,life:2.0,seed:46,alb:[.25,.205,.17]},tt),...HITS.flatMap("],
["rate:1.2},tt)),flash:t>T46[0]","rate:1.2},tt))],flash:t>T46[0]"],
["e:mul([190,130,90],1+2.6*u)","e:mul([210,150,110],3+5*u)"],["e:mul([60,100,170],1+2.6*u)","e:mul([80,125,200],4+7*u)"]]);
R('js/shots2.mjs',[["wind:t=>[-2,6,17],rel:1","wind:t=>[-2,6-9*ss(42.4,42.8,t),17],rel:1"]]);
R('js/hero.mjs',[["smile:.0066","smile:.0080"],["y-=.0026*Math.exp","y-=.0044*Math.exp"]]);
R('js/head.mjs',[["dep:'v47_'+k+sx","dep:'v48_'+k+sx"]]);
R('js/shots.mjs',[["n:90,p:[0,.4,9.5],spread:[9,.6,5],d:[0,.7,-.7],sp:1.0,v:[4,17],s:[.08,.9]","n:170,p:[0,.4,9.5],spread:[11,.6,5],d:[0,.85,-.55],sp:1.0,v:[4,20],s:[.08,1.3]"]]);
