// high-rises for the daylight parts: real relief, so that low sun rakes across it. grid 3.5 x 3.8 m matches the facade material (window edges at (n+.5)*3.5 for stone, n*1.75 for glass)
import {B} from './geo.mjs'; import {rng,T,RY,RZ,RX,mul3} from './m.mjs';
const ST=2,GL=3,CO=4,DK=5,G=3.5,F=3.8;
const snap=(w)=>(Math.max(3,Math.round(w/G))-.0)*G+G*.5;
// war damage and lived-in detail for one wall. P(u,y,o): point on the wall (u along it, y up, o outwards), bx: box in the same terms. its own random stream, so the houses themselves do not move
const wall=(b,P,ax)=>({ax,pt:P,box:(u,y,o,hu,hy,ho,m)=>b.box(P(u,y,o),ax?[ho,hy,hu]:[hu,hy,ho],0,m)});
const faces=(b,x,z,w,d)=>[[wall(b,(u,y,o)=>[x+u,y,z+d+o],0),w],[wall(b,(u,y,o)=>[x+u,y,z-d-o],0),w],[wall(b,(u,y,o)=>[x+w+o,y,z+u],1),d],[wall(b,(u,y,o)=>[x-w-o,y,z+u],1),d]];
const wound=(b,W,r,u,f,cols,rows,y0=0)=>{ // a hole several rooms wide: dark inside, floor slabs broken off at different lengths, bent bars, a ragged rim
 const hw=cols*G*.5,hh=rows*F*.5,yc=y0+(f+rows*.5)*F; for(let k=0;k<rows;k++){const s=.62+.38*r(),o=(r()-.5)*hw*.4; W.box(u+o,y0+(f+k+.5)*F,.05,hw*s,F*.47,.07,DK);}
 for(let k=0;k<=rows;k++){const y=y0+(f+k)*F; let q=-hw; while(q<hw){const s=.5+r()*1.4; if(r()<.8)W.box(q+s*.5,y-(r()*.25),.25+r()*.55,s*.5,.13,.35+r()*.6,CO); q+=s;} for(let e=0;e<4+cols*2;e++){const a=(r()*2-1)*hw,l=.6+r()*1.5; b.tube([W.pt(a,y,.4),W.pt(a+(r()-.5)*.5,y-.1-r()*.4,.5+l*.6),W.pt(a+(r()-.5),y-.4-r()*1.5,.6+l)],.045,4,DK);} }
 for(let e=0;e<8+rows*5;e++){const s=r()<.5?-1:1,a=s*hw*(.86+r()*.26),y=yc+(r()*2-1)*hh; W.box(u+a,y,.10+r()*.10,.15+r()*.5,.15+r()*.7,.12,r()<.6?ST:CO);}
 if(r()<.7){const a=(r()-.5)*hw,L=1+r()*1.6,y=y0+f*F; b.box(W.pt(u+a,y-L*.8,.55),W.ax?[.12,L,.9+r()*.5]:[.9+r()*.5,L,.12],0,CO);} };
export function towerHi(seed){ const b=new B(),r=rng(seed+77),kind=seed%3; let w=snap(11+r()*8),d=snap(11+r()*8),y=0; const n=2+(r()*2.6|0),torn=r()<.55; let top=0;
 for(let i=0;i<n;i++){ const fl=(i?6:13)+(r()*12|0),h=fl*F,last=i===n-1; const mt=kind===1?GL:ST; const tear=last&&torn?3+(r()*4|0):0; const hs=h-tear*F;
  b.box([0,y+hs/2,0],[w,hs/2,d],0,mt);
  // corner piers and vertical fins
  const fin=kind===1?.22:.55,step=kind===1?2:kind===2?1:4,fw=kind===1?.10:.34;
  for(const s of[-1,1]){ for(let k=-20;k<=20;k++){ const u=(k+.5)*G; if(((k%step)+step)%step)continue; if(Math.abs(u)<w-.3)b.box([u,y+hs/2,s*(d+fin*.5)],[fw,hs/2,fin*.5+.02],0,kind===1?DK:CO); if(Math.abs(u)<d-.3)b.box([s*(w+fin*.5),y+hs/2,u],[fin*.5+.02,hs/2,fw],0,kind===1?DK:CO);} for(const q of[-1,1])b.box([s*w,y+hs/2,q*d],[.62,hs/2+.3,.62],.0,CO); }
  // floor bands: thin every few floors, deep where the plant floors are
  const ev=kind===1?1:kind===2?6:3; for(let f=ev;f<fl-tear;f+=ev){ const deep=kind!==1&&f%6===0; const o=kind===1?.16:deep?.7:.30,hh=kind===1?.10:deep?.42:.16; b.box([0,y+f*F,0],[w+o,hh,d+o],0,CO); } if(fl>14){const f=Math.round(fl*.55);b.box([0,y+f*F+F*.5,0],[w+.12,F*.42,d+.12],0,DK);}
  // torn storeys: bare slabs, columns, hanging edges, a bite out of one corner
  if(tear){ const cx=r()<.5?-1:1,cz=r()<.5?-1:1; for(let k=0;k<=tear;k++){ const yy=y+hs+k*F,q=.30+.55*k/tear+r()*.12; const ex=w*(1-q*(.5+r()*.5)),ez=d*(1-q*.4); b.box([-cx*(w-ex),yy,0],[ex,.22,d],0,CO); b.box([cx*(ex*.2),yy,-cz*(d-ez*.8)],[w*(.5+.4*r()),.22,ez*.7],0,CO);
     if(k<tear)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){ if(a===cx&&c===cz||r()<.22)continue; b.box([a*(w-1.0)*.92,yy+F*.5,c*(d-1.0)*.92],[.36,F*.5,.36],0,CO); }
     if(k<tear&&r()<.7)b.box([-cx*w*.99,yy+F*.5,(r()-.5)*d],[.12,F*.42,d*(.2+r()*.3)],0,ST); for(let e=0;e<7;e++){const px=cx*(2*ex-w)+ (r()-.5)*.6-cx*w*0; b.tube([[-cx*w+cx*2*ex,yy,(r()*2-1)*d*.9],[-cx*w+cx*(2*ex+.7+r()),yy-.4-r()*1.6,(r()*2-1)*d*.9]],.07,4,DK);} } }
  { const q=rng(seed*97+i*13+5),fc=faces(b,0,0,w,d),fl2=Math.floor(hs/F); for(const[W,hw]of fc){ const n=q()<.75?1+(q()*2|0):0; for(let k=0;k<n;k++){const c=2+(q()*3|0),ro=2+(q()*3|0); if(hw<c*G*.6+2||fl2<ro+4)continue; wound(b,W,q,(q()*2-1)*(hw-c*G*.5-1),2+(q()*(fl2-ro-3)|0),c,ro,y);}
    for(let k=0;k<3;k++){const u=(q()*2-1)*(hw-2),f=2+(q()*(fl2-3)|0); W.box(u,y+f*F+.9,.75,1.1,.7,.55,DK);} } }
  y+=h; top=y; if(!last){ b.box([0,y+.55,0],[w+.35,.55,d+.35],0,CO); b.box([0,y+.9,0],[w-.4,.3,d-.4],0,DK); for(let k=0;k<5;k++){const a=.6+r()*1.6;b.box([(r()*2-1)*(w-3),y+1.2+a*.6,(r()*2-1)*(d-3)],[a,a*.7,a*(.6+r())],0,r()<.5?DK:CO);} }
  else if(!torn){ b.box([0,y+.7,0],[w+.4,.7,d+.4],0,CO); b.box([w*.15,y+3.4,-d*.1],[w*.45,3.2,d*.4],0,DK); b.lathe([[0,y+1],[2.2,y+1],[2.2,y+5.2],[0,y+6.6]],12,DK,T(-w*.55,0,d*.45)); b.tube([[w*.15,y+6,-d*.1],[w*.15,y+6+14+r()*16,-d*.1]],.28,6,DK); for(let k=0;k<6;k++){const a=.5+r()*1.2;b.box([(r()*2-1)*(w-2),y+1+a,(r()*2-1)*(d-2)],[a,a,a*(.6+r())],0,DK);} }
  w=snap(w*(.58+r()*.26)); d=snap(d*(.58+r()*.26)); }
 return b.done(); }
// a block of joined houses with cornices, bays, stair heads, tanks and burnt-out shells
export function blockHi(seed){ const b=new B(),r=rng(seed+31);const Q=29; const lot=(x,z,w,d,face)=>{ const fl=2+(r()*r()*8|0)+(r()<.16?4:0),h=fl*F+.9; const shell=r()<.18; const hh=shell?h*.72:h; const mt=r()<.25?GL:ST; b.box([x,hh/2,z],[w,hh/2,d],0,mt);
  for(let f=1;f<=(hh/F|0);f++)b.box([x,f*F+.0,z],[w+.14,.12,d+.14],0,CO); b.box([x,hh+.1,z],[w+.32,.26,d+.32],0,CO); for(const s of[-1,1]){b.box([x+s*(w-.16),hh+.7,z],[.16,.5,d],0,ST);b.box([x,hh+.7,z+s*(d-.16)],[w,.5,.16],0,ST);} b.box([x,hh+.25,z],[w-.3,.06,d-.3],0,DK);
  { const q=rng(seed*53+Math.round(x*7+z*3)),fc=faces(b,x,z,w,d),nf=hh/F|0; const kind=q()*4|0; for(const[W,hw]of fc){ const cols=Math.floor((hw-1)/G);
     if(kind===0)for(let f=1;f<nf;f++)for(let c=-cols;c<=cols;c++){ if(q()<.35||((c%2)+2)%2)continue; const u=c*G; W.box(u,f*F+.72,.6,1.35,.09,.62,CO); W.box(u,f*F+1.75,1.18,1.35,.04,.04,DK); W.box(u,f*F+1.25,1.18,1.3,q()<.5?.42:.03,.025,q()<.5?ST:DK); }
     if(kind===1)for(let c=-cols;c<=cols;c+=2)W.box(c*G+G*.5,hh*.5,.16,.28,hh*.5,.18,CO);
     for(let k=0;k<nf*1.2;k++){const u=(q()*2-1)*(hw-.9),f=1+(q()*(nf-1)|0); if(nf>1)W.box(u,f*F+.55,.32,.45,.34,.30,DK);}
     if(nf>3&&q()<.45){const c=1+(q()*3|0),ro=1+(q()*2|0); if(hw>c*G*.5+1.2)wound(b,W,q,(q()*2-1)*(hw-c*G*.5-1),1+(q()*(nf-ro-1)|0),c,ro);}
     if(q()<.5){let u=-hw; while(u<hw-.4){const s=.5+q()*1.5; W.box(Math.min(u+s*.5,hw-.2),hh+1.1+q()*.5,-.16,s*.5,.2+q()*.6,.17,ST); u+=s*(1.2+q()*1.4);}} // the parapet is broken, not a ruled line
   }
   for(let k=0;k<5;k++){const a=.25+q()*.5; b.tube([[x+(q()*2-1)*w*.8,hh+.3,z+(q()*2-1)*d*.8],[x+(q()*2-1)*w*.8,hh+.9+q(),z+(q()*2-1)*d*.8]],a*.16,5,DK);} if(q()<.6){const ex=x+(q()<.5?-1:1)*(8+q()*14),ez=z+(q()-.5)*16,y1=hh+1.5,y2=hh-2-q()*4; b.tube([[x,y1,z],[(x+ex)/2,Math.min(y1,y2)-1.2,(z+ez)/2],[ex,y2,ez]],.05,4,DK);} }
  if(shell){ for(let k=0;k<8;k++)b.box([x+(r()*2-1)*w*.95,hh+r()*3,z+(r()<.5?-1:1)*d*.96],[.2+r()*1.1,1+r()*2.6,.18],0,ST); for(let k=0;k<6;k++)b.box([x+(r()*2-1)*w*.7,hh+.6,z+(r()*2-1)*d*.7],[1+r(),.3+r()*.5,1+r()],0,CO,undefined); return; }
  const n=2+(r()*5|0);for(let i=0;i<n;i++){const a=.5+r()*1.5,c=.5+r()*1.4,y=.4+r()*1.0;b.box([x+(r()-.5)*(w-a)*1.5,hh+.3+y,z+(r()-.5)*(d-c)*1.5],[a,y,c],0,r()<.6?DK:CO);} if(r()<.5){const px=x+(r()-.5)*w,pz=z+(r()-.5)*d;b.box([px,hh+1.8,pz],[1.6,1.6,2.0],0,ST);b.box([px,hh+3.5,pz],[1.8,.12,2.2],0,CO);}
  if(r()<.35){const tx=x+(r()-.5)*w,tz=z+(r()-.5)*d;for(let k=0;k<4;k++)b.box([tx+(k&1?.9:-.9),hh+1.5,tz+(k&2?.9:-.9)],[.09,1.5,.09],0,DK);b.lathe([[0,hh+3],[1.4,hh+3],[1.4,hh+5.4],[0,hh+6.4]],10,DK,T(tx,0,tz));} if(r()<.4)b.tube([[x,hh,z],[x,hh+4+r()*6,z]],.07,4,DK); };
 for(let s=0;s<4;s++){let u=-Q;while(u<Q-9){let w=9+r()*11;if(u+w>Q-9-7)w=Q-9-u;const d=7+r()*3.5;const c=u+w/2,o=Q-d;const[x,z,hw,hd]=s===0?[c,-o,w/2,d]:s===1?[o,c,d,w/2]:s===2?[-c,o,w/2,d]:[-o,-c,d,w/2];lot(x,z,hw-.03,hd,s);u+=w;}}
 b.box([0,.2,0],[Q+2,.2,Q+2],0,CO); for(let k=0;k<10;k++)b.box([(r()*2-1)*14,.6,(r()*2-1)*14],[.6+r()*2,.3+r()*.8,.6+r()*2],0,CO); return b.done(); }
export const hiMats=[{type:12,base:[.185,.172,.158],base2:[.125,.118,.112],emis:[.55,0,0],p:[3.5,3.8,.018,1]},{type:12,base:[.12,.13,.145],base2:[.09,.10,.11],emis:[.55,0,0],p:[3.5,3.8,.018,2]},{type:3,base:[.20,.19,.178],base2:[.135,.13,.122],scale:.35,dirt:.9,bump:1},{type:2,base:[.055,.058,.062],base2:[.038,.040,.044],rough:.55,metal:.4,scale:.5,bump:.6}];
