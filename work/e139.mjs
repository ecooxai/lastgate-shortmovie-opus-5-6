import R from './ed.mjs';
R('core/mat.h',[['float am=.42f*','float am=.9f*'],['(1-sstep(.15f,.6f,fw))*fsin(e*6.f)','(1-sstep(.6f,2.5f,fw))*fsin(e*6.f)']]);
R('js/shots4.mjs',[['...dustRing({t:Tf,p:footL,R:9,sy:.6,sigma:.7,life:2.2,seed:4,rate:1.3},tt)','...dustRing({t:Tf,p:footL,R:9,sy:.6,sigma:2.4,life:2.6,seed:4,rate:1.3},tt),...dustRing({t:Tf+.02,p:[footL[0],.4,footL[2]-1.5],R:5,sy:1.1,sigma:2.2,life:2.2,seed:41,rate:2.0},tt)'],
['nf([7,3.5,Z4-13],[84,50,24],1.0)],rain:0','nf([7,3.5,Z4-13],[84,50,24],1.0),nf([-9,3,Z4+4],mul([260,170,96],.5+1.5*hit),1.2)],rain:0']]);
