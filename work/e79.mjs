import fs from 'fs';import R from './ed.mjs';
R('js/shots3.mjs',[["rs=0,re=0,tw=0,","rs=0,re=0,tw=0,tq=0,"],["const m=i%2?1:.45;rs+=a*m;re+=a*(1.45-m);","const m=i%2?1.05:.10;rs+=a*m;re+=a*(1.15-m);"],["he+=l*(1.45-m);}tw+=a*(i%2?1:-1);}});","he+=l*(1.15-m);}if(i%2)tw+=a;else tq-=a;}});{const j=o.jk??1;rs*=j;re*=j;tw*=j;tq*=j;hs*=j;he*=j;}"],
["const jolt=(P,l,r,s,q=r)=>{","const jolt=(P,l,r,s,q=r)=>{const tw=s>0?twS:tqE;if(s>0&&P.armL?.sh&&!o.two)P.armL={...P.armL,sh:[P.armL.sh[0]-22*r,P.armL.sh[1],P.armL.sh[2]+34*r]};"],["const hs1=o.hs!==0;jolt(","const twS=tw,tqE=tq,hs1=o.hs!==0;jolt("],
["{v:3,ph:t*2.4,eb:{}}","{v:3,ph:t*2.4,eb:{},jk:1.6}"]]);
R('js/shots5.mjs',[["pelR:[10,0,0],spine:[-14,10*Math.sin(u*9),0],head:[-10,0,0]","pelR:[10,0,0],spine:[-14+72*wh(u),10*Math.sin(u*9),16*wh(u)],head:[-10+42*wh(u),0,0]"],["legL:{p:[.2,.2,.3-.3*Math.sin(u*8)],r:[20,0,0]},legR:{p:[-.2,.05,-.4+.3*Math.sin(u*8)],r:[50,0,0]}}]],k)","legL:{p:[.2,.2+.34*wh(u),.3-.3*Math.sin(u*8)+.12*wh(u)],r:[20,0,0]},legR:{p:[-.2,.05+.40*wh(u),-.4+.3*Math.sin(u*8)+.38*wh(u)],r:[50,0,0]}}]],k)"],
["add_('54_slap',","const wh=u=>Math.exp(-(((u-.30)/.17)**2))-.45*Math.exp(-(((u-.72)/.20)**2)); add_('54_slap',"],["rim:[70,105,170]","rim:[150,215,330]"]]);
R('js/shots4.mjs',[["rim:mul([70,110,180],1.2+5*u)","rim:mul([150,215,330],1+2.5*u)"],["mul([210,120,60],1-ss(106.4,106.9,t))","mul([110,86,74],1-ss(106.4,106.9,t))"],["sigma:2.6,alb:[.80,.62,.48]","sigma:2.6,alb:[.56,.53,.54]"]]);
R('js/shots6.mjs',[["rim:mul([150,125,95],ss(175.4,175.8,t))","rim:mul([70,58,44],ss(173.5,174.5,t))"]]);
R('js/film_core.mjs',[["mul(v,.95)),add(mul(q,1.15*k),[0,.85,0])),r:.2,e:mul(o.rim,k>0?1:.6),range:2.6","mul(v,.62)),add(mul(q,.80*k),[0,.70,0])),r:.14,e:mul(o.rim,k>0?1:.6),range:1.55"]]);
R('js/head.mjs',[["-.98*S(f,.12,.21)","-.60*S(f,.12,.21)"],["-ell(ax-.0625,","-ell(ax-.0650,"]]);
fs.writeFileSync('js/head.mjs',fs.readFileSync('js/head.mjs','utf8').replaceAll("'v62_'","'v63_'"));
