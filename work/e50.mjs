import R from './ed.mjs';
R('js/towers.mjs',[
["export function towerHi(seed){",`// war damage and lived-in detail for one wall. P(u,y,o): point on the wall (u along it, y up, o outwards), bx: box in the same terms. its own random stream, so the houses themselves do not move
const wall=(b,P,ax)=>({ax,pt:P,box:(u,y,o,hu,hy,ho,m)=>b.box(P(u,y,o),ax?[ho,hy,hu]:[hu,hy,ho],0,m)});
const faces=(b,x,z,w,d)=>[[wall(b,(u,y,o)=>[x+u,y,z+d+o],0),w],[wall(b,(u,y,o)=>[x+u,y,z-d-o],0),w],[wall(b,(u,y,o)=>[x+w+o,y,z+u],1),d],[wall(b,(u,y,o)=>[x-w-o,y,z+u],1),d]];
const wound=(b,W,r,u,f,cols,rows,y0=0)=>{ // a hole several rooms wide: dark inside, floor slabs broken off at different lengths, bent bars, a ragged rim
 const hw=cols*G*.5,hh=rows*F*.5,yc=y0+(f+rows*.5)*F; for(let k=0;k<rows;k++){const s=.62+.38*r(),o=(r()-.5)*hw*.4; W.box(u+o,y0+(f+k+.5)*F,.05,hw*s,F*.47,.07,DK);}
 for(let k=0;k<=rows;k++){const y=y0+(f+k)*F; let q=-hw; while(q<hw){const s=.5+r()*1.4; if(r()<.8)W.box(q+s*.5,y-(r()*.25),.25+r()*.55,s*.5,.13,.35+r()*.6,CO); q+=s;} for(let e=0;e<4+cols*2;e++){const a=(r()*2-1)*hw,l=.6+r()*1.5; b.tube([W.pt(a,y,.4),W.pt(a+(r()-.5)*.5,y-.1-r()*.4,.5+l*.6),W.pt(a+(r()-.5),y-.4-r()*1.5,.6+l)],.045,4,DK);} }
 for(let e=0;e<8+rows*5;e++){const s=r()<.5?-1:1,a=s*hw*(.86+r()*.26),y=yc+(r()*2-1)*hh; W.box(u+a,y,.10+r()*.10,.15+r()*.5,.15+r()*.7,.12,r()<.6?ST:CO);}
 if(r()<.7){const a=(r()-.5)*hw,L=1+r()*1.6,y=y0+f*F; b.box(W.pt(u+a,y-L*.8,.55),W.ax?[.12,L,.9+r()*.5]:[.9+r()*.5,L,.12],0,CO);} };
export function towerHi(seed){`],
["  y+=h; top=y; if(!last){",`  { const q=rng(seed*97+i*13+5),fc=faces(b,0,0,w,d),fl2=Math.floor(hs/F); for(const[W,hw]of fc){ const n=q()<.75?1+(q()*2|0):0; for(let k=0;k<n;k++){const c=2+(q()*3|0),ro=2+(q()*3|0); if(hw<c*G*.6+2||fl2<ro+4)continue; wound(b,W,q,(q()*2-1)*(hw-c*G*.5-1),2+(q()*(fl2-ro-3)|0),c,ro,y);}
    for(let k=0;k<3;k++){const u=(q()*2-1)*(hw-2),f=2+(q()*(fl2-3)|0); W.box(u,y+f*F+.9,.75,1.1,.7,.55,DK);} } }
  y+=h; top=y; if(!last){`],
["  if(shell){ for(let k=0;k<8;k++)",`  { const q=rng(seed*53+Math.round(x*7+z*3)),fc=faces(b,x,z,w,d),nf=hh/F|0; const kind=q()*4|0; for(const[W,hw]of fc){ const cols=Math.floor((hw-1)/G);
     if(kind===0)for(let f=1;f<nf;f++)for(let c=-cols;c<=cols;c++){ if(q()<.35||((c%2)+2)%2)continue; const u=c*G; W.box(u,f*F+.72,.6,1.35,.09,.62,CO); W.box(u,f*F+1.75,1.18,1.35,.04,.04,DK); W.box(u,f*F+1.25,1.18,1.3,q()<.5?.42:.03,.025,q()<.5?ST:DK); }
     if(kind===1)for(let c=-cols;c<=cols;c+=2)W.box(c*G+G*.5,hh*.5,.16,.28,hh*.5,.18,CO);
     for(let k=0;k<nf*1.2;k++){const u=(q()*2-1)*(hw-.9),f=1+(q()*(nf-1)|0); if(nf>1)W.box(u,f*F+.55,.32,.45,.34,.30,DK);}
     if(nf>3&&q()<.45){const c=1+(q()*3|0),ro=1+(q()*2|0); if(hw>c*G*.5+1.2)wound(b,W,q,(q()*2-1)*(hw-c*G*.5-1),1+(q()*(nf-ro-1)|0),c,ro);}
     if(q()<.5){let u=-hw; while(u<hw-.4){const s=.5+q()*1.5; W.box(Math.min(u+s*.5,hw-.2),hh+1.1+q()*.5,-.16,s*.5,.2+q()*.6,.17,ST); u+=s*(1.2+q()*1.4);}} // the parapet is broken, not a ruled line
   }
   for(let k=0;k<5;k++){const a=.25+q()*.5; b.tube([[x+(q()*2-1)*w*.8,hh+.3,z+(q()*2-1)*d*.8],[x+(q()*2-1)*w*.8,hh+.9+q(),z+(q()*2-1)*d*.8]],a*.16,5,DK);} if(q()<.6){const ex=x+(q()<.5?-1:1)*(8+q()*14),ez=z+(q()-.5)*16,y1=hh+1.5,y2=hh-2-q()*4; b.tube([[x,y1,z],[(x+ex)/2,Math.min(y1,y2)-1.2,(z+ez)/2],[ex,y2,ez]],.05,4,DK);} }
  if(shell){ for(let k=0;k<8;k++)`]]);
R('core/mat.h',[["bool pil=!glass&&((cx%4+4)%4)==0; if(pil){x0=.30f;x1=.70f;}","bool pil=!glass&&((cx%4+4)%4)==0; if(set_&&!glass){ u32 wk=hashu(bs+17)%5; if(wk==1){x0=.30f;x1=.70f;y0=.16f;y1=.88f;} else if(wk==2){x0=.06f;x1=.94f;y0=.34f;y1=.78f;} else if(wk==3){x0=.14f;x1=.86f;y0=.20f;y1=.90f;pil=false;} } if(pil){x0=.30f;x1=.70f;}"]]);
