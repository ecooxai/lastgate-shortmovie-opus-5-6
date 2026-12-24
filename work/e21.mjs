import R from './ed.mjs';
R('js/hero.mjs',[["brow:-.0028,frown:.0003}];","brow:-.0028,frown:.0003},{U:0,D:0,wide:.10,lo:.017,brow:-.0010,frown:0,smile:.0046}];"],
["export const facePt=(x,y,z,xp)=>{const e=XP[xp||0];if(e){","export const facePt=(x,y,z,xp)=>{const e=XP[xp||0];if(e&&e.smile){const ax=abs(x),w=cl(ax/.0208,0,1.15);x/=1+e.wide*Math.exp(-(((y-MY)/.018)**2));y-=e.smile*w*w*Math.exp(-(((y-MY)/.014)**2)-((ax/.034)**6));}else if(e){"],
["if(e){const cy=MY+(e.U-e.D)/2","if(e&&e.D){const cy=MY+(e.U-e.D)/2"]]);
R('js/head.mjs',[["export function headSdf(op,soft,own,xp=0){const f=faceSdf(op,soft,0,xp);return (x,y,z)=>{let d=smin(f(x,y,z)",
`// the soldier's own proportions: a shorter, broader lower face than the shared head
export const ownPt=(x,y,z)=>{const ax=abs(x);const k=cl((-.014-y)/.060,0,1),s=k*k*(3-2*k);let Y=y;if(y<-.030&&y>-.125){Y=y+(y+.030)*.13;}else if(y<=-.125)Y=y-.01235;const g=cl((z+.055)/.05,0,1);return[x/(1+.075*s*g),Y,z];};
export function headSdf(op,soft,own,xp=0){const f0=faceSdf(op,soft,0,xp);const f=own?(x,y,z)=>{const q=ownPt(x,y,z),ax=abs(q[0]);let d=f0(q[0],q[1],q[2])*.93;
  d=smin(d,cap(q[0],q[1],q[2],[0,.004,.0755],[0,-.0270,.0878],.0050,.0066),.0060); // a broader bridge with no knife edge
  const Y=q[1]+.0034+(xp===3?-.0046*Math.min(1,ax/.0208)**2:0);
  if(xp===0||xp===3){const lx=cl(ax/.0185,0,1),w=1-lx*lx;if(ax<.0185){d=smin(d,hypot((Y+.0668)*1.0,(q[2]-.0722+.0145*lx*lx)*.80)-.0031*w,.0022);d=smin(d,hypot((Y+.0570)*1.1,(q[2]-.0732+.0145*lx*lx)*.80)-.0021*w,.0022);d=smax(d,-(max(hypot(Y+.0619+.0010*lx*lx,(q[2]-.0790+.0145*lx*lx)*.45)-.0011*(1.1-.6*lx),ax-.0195)),.0008);}}
  if(xp===3)d=smin(d,ell(ax-.0345,q[1]+.0245,q[2]-.0600,.0140,.0110,.0110),.012); // the cheeks lift
  return d;}:f0;return (x,y,z)=>{let d=smin(f(x,y,z)`],
["dep:'v39_'+k,curv:.0016,ao:.006,mat:lipMatX(0)","dep:'v41_'+k,curv:.0016,ao:.006,mat:ownLip(0)"],["[['g',1,[3]],['o',2,[3,5]]]","[['g',1,[3]],['o',2,[3,5]],['s',3,[3,5]]]"],["dep:'v39_'+k+sx,curv:.0016,ao:.006,mat:lipMatX(xp)","dep:'v41_'+k+sx,curv:.0016,ao:.006,mat:ownLip(xp)"],
["export function headParts(","const ownLip=xp=>{const m=lipMatX(xp);return(x,y,z)=>{const q=ownPt(x,y,z);return m(q[0],q[1],q[2]);};};\nexport function headParts("]]);
R('js/film_core.mjs',[["['','g','o'][fc.x]","['','g','o','s'][fc.x]"]]);
R('core/mat.h',[["float g=sat(sstep(.16f,.40f,q*.72f+.62f*gn+.50f*gm)*.95f+sstep(.0f,.8f,q)*.22f)*dr*2.2f; g=fmin_(g,.72f);","float g=sat(sstep(.18f,.74f,q*.72f+.62f*gn+.50f*gm)*.62f+sstep(.0f,.8f,q)*.20f)*dr*2.0f; g=fmin_(g,.46f); g*=1-.88f*fexp(-(sq(fabs_(po.x)-.0318f)+sq(po.y-.002f))/sq(.0185f)); g*=1-.80f*fexp(-sq(po.x/.0125f)-sq((po.y+.022f)/.030f)); if(m.p[1]<.25f)g*=1-.60f*fexp(-(sq(fabs_(po.x)-.047f)+sq(po.y+.045f))/sq(.024f));"]]);
R('js/cloth.mjs',[["   for(let it=0;it<9;it++){","   // the cloth hangs from the back of the shoulders: it cannot come round in front of them\n   const Cm=J.chest,iv=p=>{const a=p[0]-Cm[3],b=p[1]-Cm[7],c=p[2]-Cm[11];return Cm[2]*a+Cm[6]*b+Cm[10]*c;};const zl=k=>{const j=k/NX|0,i=k%NX,u=Math.abs(i/(NX-1)*2-1);return -.095+.075*u*u-.004*Math.min(j,8)+.035*Math.max(0,j-12);};\n   const back=()=>{for(let k=NX;k<n;k++){if((k/NX|0)>24)break;const q=iv([P[3*k],P[3*k+1],P[3*k+2]])-zl(k);if(q>0){P[3*k]-=Cm[2]*q;P[3*k+1]-=Cm[6]*q;P[3*k+2]-=Cm[10]*q;}}};back();\n   for(let it=0;it<9;it++){if(it===5||it===8)back();"],
["const pr=(wx*nx+wy*ny+wz*nz)*2.4;","const pr=(wx*nx+wy*ny+wz*nz)*2.4+3.2*Math.min(17,Math.hypot(wx,wy,wz))*j/NY*Math.sin(j*.62-t*19+(k%NX)*.22+this.o.seed);"]]);
R('js/shots6.mjs',[["face:{x:t>173.42&&t<174.72?2:0,lid:key([[172.8,0]","face:{x:t>173.42&&t<174.72?2:t>=174.98?3:0,lid:key([[172.8,0]"],["[174.46,.92,'s'],[176.4,.84]]","[174.46,.92,'s'],[174.95,.84],[175.35,.70,'s'],[176.4,.70]]"],
["return;}if(seam)return;const d=norm(add(norm(sub(p,c)),[(ro[1]-.5)*.7,.25+ro[2]*.5,-(.05+ro[3]*.32)])),v=","return;}if(seam)return;const d=norm(add(norm(sub(p,c)),[(ro[1]-.5)*.7,.25+ro[2]*.5,-(.05+ro[3]*.32)]));/* nothing may fly through the lens */if(d[2]<-.1){const k=(Z4+16-p[2])/d[2],X=p[0]+d[0]*k+22;if(k>0&&Math.abs(X)<60)d[0]+=((X<0?-60:60)-X)/k;}const v="],
[".075+.40*l+.012",".075+.335*l+.010"]]);
R('js/shots5.mjs',[["[127.2,-2.2,'l'],[127.70,1.4,'l'],[127.95,2.9,'l'],[128.4,5.6,'l']","[127.2,-1.7,'l'],[127.62,1.7,'l'],[127.95,3.3,'l'],[128.4,5.7,'l']"],["DP[2]+4.9]],[128.4,[-1.5,DP[1]-.3,DP[2]+7.6]]","DP[2]+5.5]],[128.4,[-1.5,DP[1]-.3,DP[2]+7.8]]"],
["nf(add(org(h.root),[-1.4,2,-2.4]),mul([24,27,34],2.4","{type:0,p:add(org(h.root),[1.1,1.9,1.0]),r:.3,e:[74,86,112],range:5,nf:1},{type:0,p:add(org(h.root),[-1.8,1.2,.8]),r:.3,e:[90,52,24],range:5,nf:1},nf(add(org(h.root),[-1.4,2,-2.4]),mul([24,27,34],3.0"]]);
R('js/shots3.mjs',[["[67.2,67.2],[68.55,68.65]","[67.2,67.2],[67.30,67.215],[67.36,67.25],[68.55,68.65]"]]);
R('js/shots4.mjs',[["nf(add(p,[-2.6,1.6,-2.2]),[26,29,36],.5)","{type:0,p:add(p,[1.3,1.3,1.5]),r:.25,e:mul([120,62,26],ss(104.0,104.4,t)),range:4,nf:1},nf(add(p,[-2.6,1.6,-2.2]),[30,33,40],.5)"],["add(p,[.3,1.3,-3.1]),'s'],[105.35,add(p,[.75,1.35,-2.1]),'s']","add(p,[.3,1.2,-2.5]),'s'],[105.35,add(p,[.72,1.3,-1.8]),'s']"]]);
R('js/shots.mjs',[["(1-(t-25.75)/.20)**2*5)","(1-(t-25.75)/.20)**2*2.2)"]]);
R('js/shots2.mjs',[["[46.4,45.36]]]","[46.4,45.24]]]"]]);
