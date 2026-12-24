import R from './ed.mjs';
R('js/shots2.mjs',[["wind:t=>[-5,-9,15],seed:2,pre:1,low:.02","wind:t=>[-3,2.5,43],seed:2,pre:1,low:.02"]]);
R('js/shots4.mjs',[
["const ex=[...set(),...s.deb.out(t)];","const ex=[...set().map(q=>/^rub[0-6]$/.test(q.mesh)&&Math.hypot(q.M[0],q.M[4],q.M[8])>.5?{...q,mesh:'rub7'}:q),...s.deb.out(t)];"],
["{type:0,p:add(org(d.H.root),[1.3,2.2,1.8]),r:.3,e:[190,130,90],range:5,nf:1}","{type:0,p:add(org(d.H.root),[1.3,2.2,1.8]),r:.3,e:mul([190,130,90],1+2.6*u),range:6,nf:1}"],
["{type:0,p:add(org(d.H.root),[-1.5,2.0,1.6]),r:.3,e:[60,100,170],range:5,nf:1}","{type:0,p:add(org(d.H.root),[-1.5,2.0,1.6]),r:.3,e:mul([60,100,170],1+2.6*u),range:6,nf:1}"]]);
R('js/shots5.mjs',[["cape(s,s.H,{wind:t=>[0,.4,-9],seed:2});},(s,t)=>{const h=s.H(t);const SW=swordInHand(h);const sh=t>127.95","cape(s,s.H,{wind:t=>[0,.4+2*ss(127.8,128.05,t),-9-9*ss(127.8,128.05,t)],seed:2});},(s,t)=>{const h=s.H(t);const SW=swordInHand(h);const sh=t>127.95"]]);
R('js/shots.mjs',[["cape(s,s.H,{wind:t=>[3,0,0],seed:2,low:.20});","cape(s,s.H,{wind:t=>[3+6*ss(17.1,17.25,t),-7*ss(17.1,17.3,t),0],seed:2,low:.20});"]]);
R('js/hero.mjs',[["y-=e.smile*w*w*Math.exp(","y-=e.smile*w*w*(1+.16*cl(x/.012,-1,1))*Math.exp("],
["-((ax/.034)**6));}else if(e)","-((ax/.034)**6));/* the cheeks push up under the eyes */y-=.0026*Math.exp(-(((y+.0170)/.0085)**2)-(((ax-.0330)/.0170)**2));}else if(e)"]]);
R('js/head.mjs',[["dep:'v46_'+k+sx","dep:'v47_'+k+sx"]]);
R('js/shots6.mjs',[["mul([420,280,170],ss(175.2,175.6,t)),.5)]","mul([420,280,170],ss(175.2,175.6,t)),.5),{type:0,p:[HL[0]-1.3,2.0,HL[2]+1.5],r:.2,e:mul([190,140,95],ss(175.5,175.9,t)),range:4,nf:1},{type:0,p:[HL[0]+1.4,2.1,HL[2]+1.6],r:.2,e:mul([190,130,80],ss(175.5,175.9,t)),range:4,nf:1}]"]]);
