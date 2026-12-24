// THE COPY: a machine from the giants' family that has taught itself to be the soldier.
// steel and orange like them; a head split down the middle like a wedge, light in the gap; two shard swords it grew for itself, black glass held together by heat
import {T,mul3,S,xp,mm,RZ,RX,sub,org} from './m.mjs'; import {mesh,box,smax,smin,detail,cap,cylY} from './sdf.mjs'; import {Hm} from './hero.mjs'; import {heroInst} from './herorig.mjs';
const {abs,max,min,hypot}=Math;
const wedge=(x,y,z)=>{const ax=abs(x);let d=smax(ax*.86+z*.51-.079,ax*.97-z*.20-.090,.010);d=smax(d,(y-.092)*.88+z*.47-.022,.012);d=smax(d,-(y+.085)*.84+z*.54-.052,.012);d=smax(d,-(y+.125),.008);d=smax(d,-z-.125+.25*max(0,y-.02),.014);return d;};
const gap=(x,y,z)=>max(abs(x)-.0085,-(z-.012-.55*max(0,y-.09)));
export function rivalParts(){ const P={};
 P.e_head=mesh((x,y,z)=>{const ax=abs(x);let d=wedge(x,y,z);d=detail(d,x,y,z,.1,.14,.13,.085,.0035,41,.0040,2);
  // cheek slots, and a fin swept back from each temple
  d=max(d,-box(ax-.088,y+.030,z+.012,.012,.0045,.040,.002),-box(ax-.088,y+.050,z+.016,.012,.0045,.034,.002));const fy=y-.050-(-z-.03)*.42;const fin=max(box(ax-.092,fy,z+.120,.0075,.030-.10*max(0,-z-.12),.105,.003),-(z+.235));d=min(d,fin);
  d=max(d,-gap(x,y,z));const nk=max(cylY(x,y+.135,z+.018,.052,.045,.004),-.5);return min(d,nk);},[-.15,-.19,-.25],[.15,.21,.18],.0016,{key:'e_head',dep:'v3',mat:(x,y,z)=>{const ax=abs(x);if(gap(x,y,z)<.0025&&z>.0)return Hm.DRK;if(y<-.110)return Hm.SUIT;if(z<-.128||ax>.0995)return Hm.STL;if(y>.046&&y<.074&&z>-.05&&z<.13)return Hm.RED;if(y<-.045)return Hm.PL2;return Hm.PLT;}});
 // three blades standing off the back, where the soldier wears the cape
 P.e_back=mesh((x,y,z)=>{let d=9;for(const[bx,by,bz,ex,ey,ez,r]of[[0,.10,-.13,0,.50,-.33,.030],[.085,.10,-.12,.20,.42,-.31,.026],[-.085,.10,-.12,-.20,.42,-.31,.026]]){const vx=ex-bx,vy=ey-by,vz=ez-bz,L=hypot(vx,vy,vz);const t=max(0,min(1,((x-bx)*vx+(y-by)*vy+(z-bz)*vz)/(L*L)));const px=x-bx-vx*t,py=y-by-vy*t,pz=z-bz-vz*t;const w=r*(1.25-1.05*t);const side=px,along=hypot(py,pz);d=min(d,max(abs(side)-.0065*(1.2-.8*t),along-w)*.8);}const plate=box(x,y-.10,z+.118,.115,.085,.016,.008);return min(d,detail(plate,x,y-.1,z+.118,.115,.085,.016,.05,.003,12,.003,1));},[-.26,-.02,-.38],[.26,.55,-.08],.0032,{key:'e_back',dep:'v1',mat:(x,y,z)=>y>.36?Hm.RED:y<.19&&z>-.14?Hm.PL2:Hm.PLT});
 return P; }
export const rivalMats=heroMats=>heroMats.map((m,i)=>i===Hm.PLT?{...m,base:[.150,.152,.158],base2:[.095,.097,.102],rough:.34,metal:.55,wear:.62}:i===Hm.PL2?{...m,base:[.040,.041,.045],base2:[.026,.027,.030],metal:.5}:i===Hm.RED?{...m,base:[.52,.190,.022],base2:[.36,.125,.015],wear:.55}:i===Hm.GLO?{...m,emis:[15,6.2,1.5]}:i===Hm.BLD?{...m,base:[.022,.020,.022],base2:[.012,.011,.012],rough:.10,metal:.25,emis:[15,3.1,.42]}:i===Hm.HOT?{...m,emis:[90,34,7]}:m);
const EM=[34,13.5,3.2];
// E: {H pose, SA, SB sword matrices}. o.on 0..1 swords alive, o.eye light in the head, o.burn scorch
export function rivalInst(E,o={},sword,SHD){ const el=heroInst(E.H),J=el.J,eye=o.eye??1,on=o.on??1; const cus=[0,.18+(o.burn||0),0,0];
 const L=el.list.filter(q=>!/visor|glow|helm/.test(q.part)).map(q=>({mesh:'h_'+q.part,mat:'elite',M:q.M,cus:[q.part==='chest'?.0:Math.max(.02,eye*.8),cus[1],0,0],seed:9}));
 L.push({mesh:'e_head',mat:'elite',M:J.head,cus,seed:17},{mesh:'e_back',mat:'elite',M:J.chest,cus,seed:23});
 if(eye>.02){const P=[[0,-.074,.020],[0,-.030,.062],[0,.030,.098],[0,.060,.066],[0,.086,.020]].map(p=>xp(J.head,p));for(let i=0;i<4;i++)L.push({beam:[P[i],P[i+1],.0062,EM.map(v=>v*eye)]});}
 for(const k of['A','B'])if(E['S'+k]){const list=sword(E['S'+k],{SH:SHD,e:.30+.42*on,a:k==='A'?on:on*.93,scale:k==='A'?1:.92,noBlade:on<=.01});list.forEach((q,i)=>{if(q.glow){L.push({...q,glow:[11*on,2.3*on,.30*on],M:q.M});return;}let M=q.M;if(/^bs/.test(q.mesh)){const j=((i*37)%11)/11-.5;M=mul3(q.M,T(.010*j,.016*j,.006*j),RZ(j*26),S(1.10-.25*Math.abs(j),1.12,1.3));}L.push({...q,mat:'elite',M,seed:(q.seed||0)+(k==='A'?0:40)});});}
 return L; }
