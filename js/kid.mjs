// the child who finds the shard: about six years old, squatting in a hooded raincoat, one hand reaching out. metres, facing +z. an original shape
import {mesh,ell,cap,smin,smax,box} from './sdf.mjs'; import {vn} from './m.mjs'; const {sin,cos,abs,max,min,hypot,atan2}=Math;
export const KHEAD=[0,.688,.088], KS=.90; // where the head turns, and its size
const ridge=(x,y,z)=>1-2*abs(vn(x,y,z));
const SH=[.106,.512,.012]; const ARM={near:[SH,[.176,.402,.135],[.105,.372,.318]],far:[[-.106,.512,.012],[-.186,.392,.072],[-.128,.418,.186]]};
// a small open hand: u along the fingers, palm up
const hand=(x,y,z,w,dir,s,curl)=>{const L=hypot(...dir),u=dir.map(q=>q/L);const r=[u[2],0,-u[0]],rl=hypot(r[0],r[2]);r[0]/=rl;r[2]/=rl;const n=[u[1]*r[2]-u[2]*r[1],u[2]*r[0]-u[0]*r[2],u[0]*r[1]-u[1]*r[0]];const px=x-w[0],py=y-w[1],pz=z-w[2];const b=px*u[0]+py*u[1]+pz*u[2],c=px*r[0]+py*r[1]+pz*r[2],m=px*n[0]+py*n[1]+pz*n[2];if(abs(b-.04)>.12||abs(c)>.10||abs(m)>.09)return hypot(b-.04,c,m)-.05;
 let d=smin(ell(c,b-.030,m,.027,.034,.0135),cap(c,b,m,[0,-.03,0],[0,.012,0],.019,.020),.012);const F=[.040,.047,.044,.034];for(let k=0;k<4;k++){const o=k-1.5,x0=o*.0128,sp=o*.13,l=F[k],h=m;const a=[x0,.054,.001],q=[x0+sin(sp)*l*.55,.054+cos(sp)*l*.55*(1-curl*.15),.004+curl*.010],t=[x0+sin(sp)*l,.054+cos(sp)*l*(1-curl*.45),.008+curl*.036];d=smin(d,min(cap(c,b,h,a,q,.0074,.0068),cap(c,b,h,q,t,.0068,.0058)),.004);}
 return smin(d,min(cap(c,b,m,[-s*.020,.018,.003],[-s*.040,.040,.012],.0086,.0074),cap(c,b,m,[-s*.040,.040,.012],[-s*.044,.062,.020],.0074,.0060)),.006);};
const coat=(x,y,z)=>{ const ax=abs(x),a=atan2(x,z+.12);
 let d=cap(x*.92,y,z,[0,.250,-.115],[0,.470,-.002],.130,.104); // a bent back
 d=smin(d,cap(ax,y,z,[.02,.532,.012],[.100,.508,.010],.046,.050),.05);
 d=smin(d,cap(ax,y,z,[.060,.245,-.10],[.112,.372,.118],.090,.074),.05); // thighs under the cloth
 d=smin(d,cap(ax,y,z,[.112,.360,.115],[.108,.235,.085],.070,.066),.03);
 {const u=max(0,min(1,(.36-y)/.32));const r=.118+.078*Math.pow(u,.7)+(.012*sin(a*7+1.2)+.007*sin(a*13+.4))*u;let sk=hypot(x*.98,(z+.105)*(z>-.105?.95:1.02))-r;sk=max(smax(sk,y-.33,.10),.045+.010*sin(a*5+.7)-y);d=smin(d,sk,.075);} // the hem spreads around the feet
 d=max(d,-ell(x,y-.05,z-.10,.150,.150,.150)); // open at the front, over the boots
 for(const k of['near','far']){const A=ARM[k];d=smin(d,cap(x,y,z,A[0],A[1],.050,.042),.022);const w=A[2],e=A[1],q=[w[0]+(e[0]-w[0])*.10,w[1]+(e[1]-w[1])*.10,w[2]+(e[2]-w[2])*.10];d=smin(d,cap(x,y,z,e,q,.041,.036),.016);
  const L=hypot(w[0]-e[0],w[1]-e[1],w[2]-e[2]),v=[(w[0]-e[0])/L,(w[1]-e[1])/L,(w[2]-e[2])/L];const t=(x-e[0])*v[0]+(y-e[1])*v[1]+(z-e[2])*v[2],ra=hypot(x-e[0]-v[0]*t,y-e[1]-v[1]*t,z-e[2]-v[2]*t);if(ra<.075&&t>-.09&&t<L+.02)d+=.0045*sin(t*105+3*vn(x*20,y*20,z*20))*max(0,1-abs(t)/.09)+max(-.012,-.6*max(0,t-L*.88)*(ra<.030?-1:0));}
 // cloth: long pulls from the shoulder and hip, short creases at the bends
 const w=.5+.5*vn(x*5,y*5+3,z*5),wx=.030*vn(x*6+3,y*6,z*6),wz=.030*vn(x*6,y*6+7,z*6);const sh=(q,p)=>Math.pow(max(0,ridge(...q)),p); // thin rubbered cloth: sharp ridges, flat valleys
 d-=.0070*sh([(x+wx)*11+y*3,y*4.2-z*3,(z+wz)*10+y*4],2.2)*(.35+.65*w)+.0050*sh([(x+wx)*24+y*9,y*9+3,(z+wz)*22-y*8],2.6);
 {const L=max(0,min(1,(.34-y)/.24));d-=.0110*L*sh([a*2.4+.3*vn(x*7,y*7,z*7),y*1.4+5,1.7],1.7);} // long folds that hang to the hem
 d-=.0060*max(0,1-abs(y-.330)/.10)*sh([x*7,(y+.5*z+wx)*23,z*7],2);
 // the front: a storm flap, a seam across the back, pocket
 d=min(d,smax(d-.0045,max(abs(x-.006)-.022,-(z-.02),y-.52,.24-y),.004)); if(z<0)d+=.0028*max(0,1-abs(y-.440-.02*cos(x*20))/.0045);
 return d;};
const boots=(x,y,z)=>{const ax=abs(x)-.100;let d=cap(ax,y,z,[0,.205,.075],[0,.065,.058],.050,.044);d=smin(d,ell(ax-.004,y-.040,z-.108,.041,.041,.085),.03);d=smax(d,-(y-.004),.008);d=min(d,box(ax-.003,y-.011,z-.092,.038,.011,.088,.009));d=smin(d,cap(ax,y,z,[0,.198,.075],[0,.206,.076],.054,.054),.006);return d;};
const scarf=(x,y,z)=>{const a=atan2(x,z-.040);const q=y-.558-.014*cos(a*1.0)-.006*sin(a*3);return hypot(hypot(x,(z-.040)*1.04)-.066-.006*sin(a*2+1),q*.86)-.030+.0026*sin((a*.085+y*.8)*300);};
export function kidParts(P){ const N=ARM.near,Fa=ARM.far;const hn=(x,y,z)=>hand(x,y,z,[N[2][0],N[2][1],N[2][2]],[-.10,-.02,.40],1,.55),hf=(x,y,z)=>hand(x,y,z,Fa[2],[.35,-.12,.28],-1,1);
 const parts=(x,y,z)=>[coat(x,y,z),Math.min(hn(x,y,z),hf(x,y,z)),boots(x,y,z),scarf(x,y,z)];
 P.kidc=mesh((x,y,z)=>{const q=parts(x,y,z);return min(q[0],q[1],q[2],q[3])*.8;},[-.27,-.005,-.36],[.27,.64,.46],.0040,{key:'kidc',dep:'v6',mat:(x,y,z)=>{const q=parts(x,y,z);let b=0;for(let i=1;i<4;i++)if(q[i]<q[b])b=i;for(let i=0;i<3;i++)if(b===0&&hypot(x-.018,y-.480+.070*i)<.0085&&z>0)return 2;return b;}});
 // the hood turns with the head: a loose shell, a rolled rim, a soft droop at the back
 P.kidh=mesh((x,y,z)=>{const a=atan2(x,y-.02);const back=max(0,min(1,(.05-z)/.12));const f=.0030*back*Math.pow(max(0,ridge(x*5+3,y*3.2+z*6,z*4)),3)+.0016*back*Math.pow(max(0,ridge(x*13+y*6,y*7,z*11)),3)+.0022*max(0,sin((y-.02)*70+x*9)*.5+.5)*max(0,1-abs(y+.085)/.05);let o=ell(x,y-.016,z+.020,.112,.134,.128);o=smin(o,cap(x,y,z,[0,.070,-.100],[0,-.010,-.150],.050,.032),.05);o=smin(o,ell(x,y+.105,z+.030,.092,.050,.085),.05);o-=f;const cut=z-.052-.034*max(0,(y-.02)/.13)+.040*max(0,-(y+.02)/.10)*1.0;let d=smax(abs(o+.006)-.0042,cut,.004);d=max(d,-(y+.150));
  const rim=hypot(o+.004,cut)-.0085+.0007*sin(a*22);return min(d,rim)*.8;},[-.14,-.155,-.20],[.14,.17,.12],.0042,{key:'kidh',dep:'v6',mat:()=>0});
 return P;}
