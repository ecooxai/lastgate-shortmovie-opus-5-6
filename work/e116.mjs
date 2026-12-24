import R from './ed.mjs';
R('js/hero.mjs',[
["brow:.0046,frown:.0016}];","brow:.0046,frown:.0016},...[.25,.5,.75].map(a=>({U:0,D:0,wide:.10*a,lo:.017,brow:-.0010*a,frown:0,smile:.0080*a,amt:a}))];export const SMI=xp=>xp===3?1:XP[xp]&&XP[xp].amt||0;"],
["y-=.0044*Math.exp(-(((y+.0170)/.0085)**2)-(((ax-.0330)/.0170)**2));}","const A=e.amt??1;y-=.0050*A*Math.exp(-(((y+.0165)/.0085)**2)-(((ax-.0330)/.0170)**2));/* and the inner brows let go */y-=.0020*A*Math.exp(-(((y-.0235)/.0110)**2)-(((ax-.013)/.017)**2));}"],
[":xp===2?.0042*(1-u)+.0012:0;const b=new B()",":xp===2?.0042*(1-u)+.0012:SMI(xp)*(.0024*(1-u)-.0006*u);const b=new B()"]]);
R('js/head.mjs',[["browMesh,lipMat,","browMesh,SMI,lipMat,"],
["(xp===3?-.0046*Math.min(1,ax/.0208)**2:0)","-.0046*SMI(xp)*Math.min(1,ax/.0208)**2"],
["if(xp===0||xp===3||xp===4){","if(xp===0||xp>=3){"],
["(xp===3?.0035:0)*v","(.0035*SMI(xp))*v"],["(xp===3?.0017:.0006)","(.0006+.0011*SMI(xp))"],
["if(xp===3){d=smin(d,ell(ax-.0340,","if(SMI(xp)){const d1=d;d=smin(d,ell(ax-.0340,"],
[".0135,.0040,.0050),.005);} // the cheeks lift",".0135,.0040,.0050),.005);d=d1+(d-d1)*SMI(xp);} // the cheeks lift"],
["['f',4,[0,3,5]]]","['f',4,[0,3,5]],['p',5,[0,3,5]],['q',6,[3,5]],['r',7,[3,5]]]"],
["dep:'v67_'+k+sx","dep:(SMI(xp)?'v68_':'v67_')+k+sx"]]);
R('js/film_core.mjs',[["['','g','o','s','f'][fc.x]","['','g','o','s','f','p','q','r'][fc.x]"]]);
R('js/shots6.mjs',[["face:{x:t>173.42?3:0,","face:{x:t<173.42?0:t<174.56?5:t<174.68?6:t<174.82?7:3,"]]);
// blotchy, weathered skin on the bare face: blood under the cheeks and nose, sallow brow, soot worn into the folds, dry pale patches
R('core/mat.h',[["base=base*mix(v3(1),v3(.62f,.48f,.50f),sat(sk)*.55f)","{ float b1=fbm(po*19.f+v3(1.7f,5,2),3,fw*19),b2=fbm(po*88.f+v3(6,1,3),3,fw*88),b3=fbm(v3(po.x*52,po.y*31,po.z*52)+v3(2,9,4),4,fw*52); base=base*mix(v3(1),v3(1.10f,.76f,.70f),sat(b1*1.5f+.12f)*.42f)*mix(v3(1),v3(.90f,.95f,.86f),sat(-b1*1.5f)*.45f)*(1+.13f*b2); float dust=sat((b3-.10f)*2.4f)*sat(.35f+bl(.050f,-.030f,.045f,.026f)+bl(0,.055f,.070f,.028f)*.8f+bl(.030f,-.075f,.050f,.024f)*.7f); base=mix(base,v3(.150f,.112f,.088f),dust*.34f); rough=mixf(rough,.68f,dust*.6f); }\n base=base*mix(v3(1),v3(.62f,.48f,.50f),sat(sk)*.55f)"]]);
