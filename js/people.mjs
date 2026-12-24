// real heads for the people of the city: the soldier's sculpt, changed per person, with cut hair. head frame, eyes at y=.001
import {mesh,ell,cap,smin,smax,cl} from './sdf.mjs'; import {vn,fbm3,norm,add,sub,mul} from './m.mjs'; import {B} from './geo.mjs'; import {headSdf} from './head.mjs'; import {lipMat,EY0 as EY,ER0 as ER,lidUp0 as lidUp} from './hero.mjs';
const {min,max,abs,hypot,sin,cos}=Math; const S3=(x,p,q)=>{x=cl((x-p)/(q-p),0,1);return x*x*(3-2*x);};
const skull=(x,y,z)=>smin(ell(x,y-.024,z+.022,.0690,.0745,.0905),ell(x,y-.002,z+.010,.0665,.0935,.0850),.02);
// w: width, j: lower face length, n: narrow jaw, eye: eye size, es: eye height, nw nz: nose width and reach, lip: lip fullness, lw: mouth width, ck: cheek fullness, br: brow weight, ba: brow arch, hair: as the builds in crowd.mjs, old: age lines
export const FACES=[{w:1.02,j:1,n:-.05,eye:0,es:0,nw:.10,nz:.0010,lip:0,lw:.03,ck:0,br:1,ba:0,hair:0},
 {w:.95,j:.93,n:.17,eye:.12,es:.10,nw:-.16,nz:-.0035,lip:.42,lw:-.06,ck:.0022,br:.50,ba:.0022,soft:1,hair:1},
 {w:1.09,j:1.02,n:-.08,eye:-.04,es:-.10,nw:.26,nz:.0016,lip:.10,lw:.06,ck:.0010,br:1.15,ba:-.0012,hair:4},
 {w:.96,j:1.04,n:.05,eye:-.02,es:-.05,nw:-.04,nz:.0030,lip:-.12,lw:.02,ck:-.0014,br:.85,ba:0,hair:3},
 {w:1.0,j:.90,n:.19,eye:.10,es:.04,nw:.06,nz:-.0042,lip:.62,lw:0,ck:.0030,br:.46,ba:.0030,soft:1,hair:2},
 {w:1.05,j:.80,n:.17,eye:.15,es:.12,nw:-.08,nz:-.0100,lip:.16,lw:-.16,ck:.0016,br:.34,ba:.0014,soft:1,kid:1,hair:0},
 {w:.98,j:.95,n:.13,eye:.07,es:-.08,nw:.02,nz:-.0018,lip:.30,lw:.02,ck:.0014,br:.55,ba:.0010,soft:1,hair:1},
 {w:1.06,j:.79,n:.18,eye:.27,es:.15,won:1,nw:-.10,nz:-.0105,lip:.34,lw:-.20,ck:.0016,br:.32,ba:.0014,soft:1,kid:1,hair:0}];
const G2=(a,b,ra,rb)=>Math.exp(-((a/ra)**2)-((b/rb)**2));
// from a point of this person's head to the same point of the sculpt
const warp=F=>(x,y,z)=>{let X=x/F.w,Y=y,Z=z;if(y<-.006)Y=-.006+(y+.006)/F.j;const fz=S3(z,.035,.060);
  X*=1+F.n*S3(-Y,.045,.105)*S3(z,-.02,.03);
  {const sx=X<0?-1:1,ex=X-sx*EY[0],ey=Y-EY[1],g=Math.exp(-((ex*ex+ey*ey)/(.021*.021)))*S3(z,.02,.045);X=sx*EY[0]+ex/(1+F.eye*g);Y=EY[1]+ey/(1+(F.eye+F.es)*g);}
  {const g=G2(X,Y+.030,.021,.020)*S3(z,.060,.082);X/=1+F.nw*g;Z-=F.nz*G2(X,Y+.028,.017,.022)*S3(z,.066,.090);}
  {const g=G2(X,Y+.0672,.030,.0125)*fz;Y=-.0672+(Y+.0672)/(1+F.lip*g);X/=1+F.lw*g;}
  if(F.won)Y-=.0030*Math.exp(-(((Math.abs(X)-.018)/.0085)**2)-(((Y+.066)/.013)**2))*fz; // the corners of the mouth lift
  return[X,Y,Z];};
const face=F=>{const f=headSdf(F.kid?.88:.86,F.soft),wp=warp(F);return(x,y,z)=>{const q=wp(x,y,z);let d=f(q[0],q[1],q[2])*.84; const ax=abs(x);
   d-=F.ck*G2(ax-.040,y+.026,.024,.026)*S3(z,.005,.035);
   d-=(F.soft?.0030:.0016)*G2(ax-.0310,y+.0520*F.j,.0135,.0170)*S3(z,.030,.050); // no pinched hollow beside the mouth
   if(F.kid){d=smin(d,ell(ax-.0185,y+.0400,z-.0260,.0330,.0370,.0370),.024);d=smin(d,ell(x,y-.056,z-.006,.064,.040,.070),.03);} // one round, soft lower face, high forehead
   return smax(d,-(y+.128)-z*.25,.01);};};
const skullK=(x,y,z)=>smin(skull(x,y,z),ell(x,y-.056,z-.006,.064,.040,.070),.03);
export function hairSdf(st,kid,thin){const sk=kid?skullK:skull;const fr=kid?.17:0; return (x,y,z)=>{const a=Math.atan2(x,z+.020),f=cos(a),R=hypot(x,z+.020); const az=a*R; const wv=.010*vn(x*30,y*18,z*30);const stz=(thin?.25:1)*(.0030*vn((x+wv)*170,y*26,z*170)+.0030*vn((x+wv)*420+7,y*40,z*420)); // strands run down the head
   const e=st===1?.36-.10*S3(-f,-.93,-.70)-.62*S3(-f,-.62,-.30)-.5*S3(-f,-.1,.4):.38-.10*S3(-f,-.93,-.72)-.17*S3(-f,-.70,-.42)-.28*S3(f,.14,.24)*(1-S3(f,.33,.47))-.66*S3(-f,.12,.46);
   const low=.034+R*Math.tan(max(-1.1,e-fr*S3(f,.45,.75)*(1+.35*vn(x*70,3,1)))); const th=(thin?.0022:st===2?.0065:st===1?.012:.0105)*(.55+.45*S3(y,low,low+.035))+(kid&&!thin?.0025:0); let d=sk(x,y,z)-th-stz; d=smax(d,low-y+.8*stz,.006); d=max(d,-(sk(x,y,z)+.004));
   if(st===1&&!thin){const s=(abs(x)-.071)*1.0; let l=ell(s,y+.052,z+.028,.0135,.092,.044)-stz*1.6; l=smin(l,ell(x,y+.050,z+.088,.070,.105,.026)-stz*1.6,.016); l=max(l,-y-.135+.012*vn(x*60,1,z*60)); d=smin(d,l,.016);}
   if(st===2&&!thin){d=smin(d,ell(x,y-.052,z+.112,.030,.030,.027)-stz*1.4,.008);}
   if(st===3){const c=max(ell(x,y-.060,z+.016,.081,.062,.094)-.0045+.0012*vn(x*300,y*300,z*300),-(y-.052+z*.05));d=min(d+.006,c);d=min(d,max(hypot(hypot(x,(z+.016)*.86)-.0805,(y-.056)*.8)-.0085+.0010*vn(x*260,y*20,z*260),-9));}
   return d*.8;};}
// strands of hair: crown to fringe (child), swept back (short), or falling to the shoulders (long), or drawn into a knot (bun)
const h2=(i,j=0,k=0)=>{let h=Math.imul(i+1,374761393)^Math.imul(j+1,668265263)^Math.imul(k+1,1274126177);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
export function strandHair(st='kid',NC=520,seed=0){const b=new B(),kid=st==='kid',sk=kid?skullK:skull;const g=(x,y,z)=>{const e=.002,d=sk(x,y,z);return norm([sk(x+e,y,z)-d,sk(x,y+e,z)-d,sk(x,y,z+e)-d]);};const C=[.010,.10,-.030],part=seed%2?-.024:.024;
 const lowEl=F=>kid?max(-1.0,.20-.17*S3(-F,-.70,-.42)-.34*S3(F,.10,.24)*(1-S3(F,.33,.50))-.30*S3(-F,-.24,.02)-.62*S3(-F,.10,.46)):.445-.05*S3(-F,-.97,-.86)+.075*S3(-F,-.90,-.74)-.27*S3(-F,-.72,-.42)-.085*S3(F,-.16,-.02)*(1-S3(F,.15,.23))-.24*S3(F,.15,.23)*(1-S3(F,.33,.47))-.62*S3(-F,.12,.46);
 const n=st==='long'?9:6;for(let c=0;c<NC;c++){const a=(h2(c,1,seed)*2-1)*Math.PI,f=cos(a),front=S3(f,.35,.75);const e0=lowEl(f)+.02,el=1.5-(1.5-(kid?.20:e0))*Math.pow(h2(c,2,seed),kid?.75:.58);const d=[sin(a)*cos(el),sin(el),cos(a)*cos(el)];let r=.12;for(let i=0;i<20;i++)r-=sk(d[0]*r,d[1]*r+.034,d[2]*r-.020)*.8;let p=[d[0]*r,d[1]*r+.034,d[2]*r-.020];const side=p[0]>part?1:-1,top=S3(p[1],.060,.092),fz=S3(p[2],.010,.050);
  const L=kid?(.042+.030*h2(c,3))*(1+.15*front)+.044*S3(-f,-.45,.15):st==='long'?.17+.07*h2(c,3)+.05*top:st==='bun'?.075+.03*h2(c,3):(.018+.014*h2(c,3))*(1-top)+(.055+.035*h2(c,3)+.02*fz)*top;const lift=kid?.0045+.0085*h2(c,4)*h2(c,9):st==='long'?.0035+.0075*h2(c,4)*(.4+.6*top):st==='bun'?.003+.002*h2(c,4):.0018+top*(.004+.012*fz+.006*h2(c,4));const path=[];let v=null;
  for(let i=0;i<=n;i++){path.push(p.slice());const G=g(...p),u=i/n;let w=kid?[(p[0]-C[0])*8+front*.35+(h2(c,5)-.5)*.5,-1.0-.4*front,(p[2]-C[2])*8+(h2(c,6)-.5)*.5]:st==='long'?[side*(1-u)*(1-u)*(.30+.8*fz)-p[0]*7*u*(p[1]<.02?1:0)+(h2(c,5)-.5)*.22,-.45-1.6*u-.6*(1-top),-.70*(1-u)*(.3+fz)-(p[2]+.045)*5*u*(p[1]<.0?1:0)+(h2(c,6)-.5)*.22]:st==='bun'?[-p[0]*6*u,.15-.3*u,-1.1]:[side*(.55*top+.10)+(h2(c,5)-.5)*.3,-.1-.6*(1-top)-.5*u*top,-1.05];const s0=sk(...p);const dn=w[0]*G[0]+w[1]*G[1]+w[2]*G[2];w=norm(sub(w,mul(G,dn*(s0<.02?.96:.2))));v=v?norm(add(mul(v,.5),mul(w,.55))):w;p=add(p,mul(v,L/n));const s=sk(...p),H=lift*(kid?1-.35*u:sin(min(1,(i+1)/n*1.5)*1.75))+.0012;if(st!=='long'||s<H||p[1]>.03)p=add(p,mul(g(...p),(H-s)*(s<H?1:.5)));}
  const low=q=>{const A=Math.atan2(q[0],q[2]+.02);return .034+hypot(q[0],q[2]+.02)*Math.tan(lowEl(cos(A)));};const K=st==='long'?12:kid?22:13;
  for(let k=0;k<K;k++){const ox=(h2(c,k,1)-.5),oy=(h2(c,k,2)-.5),oz=(h2(c,k,3)-.5);const pts=[];for(let i=0;i<=n;i++){const q=path[i],u=i/n,sp=.0125*(1-(kid?.62:.5)*u);const wv=st==='long'?.005*sin(u*7+h2(c,8)*6)*u:0;const P=[q[0]+ox*sp+wv,q[1]+oy*sp*.7,q[2]+oz*sp+wv*.6];const s=sk(...P);if(s<.0010){const G=g(...P);for(let m=0;m<3;m++)P[m]+=G[m]*(.0010-s);}if(kid&&i>1&&P[1]<low(P)-.004+.016*(h2(c,7)-.5)+.010*(h2(c,k,5)-.5))break;pts.push(P);}if(pts.length<3)continue;const w=kid?.00026+.00020*h2(c,k,4):.00050+.00030*h2(c,k,4);b.tube(pts,u=>w*(1-.7*u*u),3,0,false);}}
 if(st==='bun')for(let i=0;i<260;i++){const a=h2(i,41)*6.283,t=h2(i,42),c0=[0,.050,-.128];const pts=[];for(let k=0;k<=8;k++){const q=a+k*.42,R=.024+.004*sin(q*2+i),y=(t-.5)*.040*(1-.2*Math.abs(k-4)/4);pts.push([c0[0]+cos(q)*R*Math.sqrt(max(.1,1-(y/.026)**2)),c0[1]+y+.004*sin(q+i),c0[2]+sin(q)*R*Math.sqrt(max(.1,1-(y/.026)**2))]);}b.tube(pts,()=>.0007+.0004*h2(i,43),3,0,false);}
 return b;}
// eyebrows and the dark line of the lashes, laid on the finished face
function browsLashes(b,F,f){const W=F.w,k=.45+.60*F.br,NB=F.won?80:F.kid?110:120+200*F.br|0;for(const s of[-1,1]){for(let i=0;i<NB;i++){const u=h2(i,1,s+2),v=h2(i,2,s+2)-.5;const x=(.0125+u*.0375)*W,y=.0178+(F.kid?.0010:0)+(.0082+F.ba)*sin(u*1.8)-.0052*u*u+v*(.0068-.0046*u)*k+(F.won?.0022+.0050*(1-u)*(1-u):0);const pts=[];const a=(F.won?.28:.75)-u*(F.won?.62:.95)+v*1.1,L=.0052;let z=.10;for(let t=0;t<=2;t++){const px=x+cos(a)*L*t/2,py=y+sin(a)*L*t/2;for(let q=0;q<(t?8:26);q++){const d=f(s*px,py,z);z-=d*.8;}pts.push([s*px,py,z+.0004+.0004*t]);}b.tube(pts,w=>(F.kid?.00017:F.soft?.00022:.00030)*(1-w*.6),3,0,false);}
  const r=ER*(1+F.eye*.72),pts=[],low=[];for(let i=0;i<=16;i++){const uu=i/16*2-1,ex=uu*.0134*(1+F.eye*.8),q=cl(1-(ex/.0152)**2,0,1),e=lidUp(ex,q,.90)+ex*.07/ER;const R=r+.0014,zz=Math.sqrt(max(1e-6,R*R-ex*ex));pts.push([s*(EY[0]*W+ex),EY[1]+zz*sin(e),EY[2]+zz*cos(e)]);}b.tube(pts,w=>.00055*(.35+.65*Math.sin(Math.PI*min(1,w*.9+.1)))*(F.soft?1.25:.9),4,0,false);
  for(let i=0;i<34;i++){const uu=i/33*1.9-.92,ex=uu*.0132,q=cl(1-(ex/.0152)**2,0,1),e=lidUp(ex,q,.90)+ex*.07/ER,R=r+.0014,zz=Math.sqrt(max(1e-6,R*R-ex*ex)),p=[EY[0]*W+ex,EY[1]+zz*sin(e),EY[2]+zz*cos(e)],L=(F.soft?.0072:.0050)*(.7+.3*uu);b.tube([[s*p[0],p[1],p[2]],[s*(p[0]+ex*.12),p[1]+L*.18,p[2]+L*.55],[s*(p[0]+ex*.30),p[1]+L*.62,p[2]+L*.85]],w=>.00022*(1-w*.8),3,0,false);}}}
export function peopleParts(P,only){ const vox=.0030; for(let v=0;v<FACES.length;v++){if(only&&!only(v))continue;const F=FACES[v];
   const vx=F.kid?vox*.8:vox,wq=warp(F);P['fh'+v]=mesh(face(F),[-.105,-.135,-.125],[.105,.125,.115],vx,{key:'c_head',dep:'vc_'+v+(v===7?'y':''),curv:.0026,ao:.007,mat:(x,y,z)=>{const q=wq(x,y,z);return lipMat(q[0],q[1],q[2])?2:0;}});
   P['fr'+v]=mesh(hairSdf(F.hair===4||F.hair<3?0:F.hair,F.kid,F.hair<3),[-.115,-.160,-.150],[.115,.135,.115],vox,{key:'c_hair',dep:'vc_'+v,mat:F.hair===3?(x,y,z)=>y>.046-z*.05?1:0:()=>0}); } const ST=['short','long','','','bun','kid','long','kid'];for(let v=0;v<8;v++)if(ST[v]&&(!only||only(v)))P['fs'+v]=(b=>{browsLashes(b,FACES[v],face(FACES[v]));return b.done();})(strandHair(ST[v],v===7?760:v===5?360:520,v)); for(const v of[2,3])if(!only||only(v))P['fs'+v]=(b=>{browsLashes(b,FACES[v],face(FACES[v]));return b.done();})(new B()); }

export const EYES=v=>({x:EY[0]*FACES[v].w,y:EY[1],z:EY[2]-FACES[v].eye*.0045,r:ER*(1+FACES[v].eye*.72)});
