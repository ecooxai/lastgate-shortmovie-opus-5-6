import R from './ed.mjs';
R('js/sets4.mjs',[["const stretch=(b,x0,x1,broken)=>{ const n=","const stretch=(b,x0,x1,broken)=>{ const q=rng(x0*31+7); const n="],
["if(r()<.7)b.box([x+(r()-.5)*w*.5,14+r()*24,6.95]",`// the city side: every bay different - gangways, stairs, pipes, doors, plated-over holes, a gun mount or a broken lip on top
    { const Z=-6.05,kd=Math.floor(q()*5),lv=[11,22,33].filter(()=>q()<.72); for(const y of lv){b.box([x,y,Z-1.1],[w/2-1.0,.14,1.1],.03,C.STL);for(const yy of[.55,1.1])b.tube([[x-w/2+1,y+yy,Z-2.1],[x+w/2-1,y+yy,Z-2.1]],.06,5,C.RUST);for(let k=0;k<4;k++){const px=x-w/2+1.2+k*(w-2.4)/3;b.tube([[px,y,Z-2.1],[px,y+1.1,Z-2.1]],.06,5,C.STL);b.tube([[px,y-1.9,Z],[px,y-.1,Z-1.9]],.10,5,C.RUST);}}
     if(kd<3){const y0=kd*11,s=q()<.5?1:-1;b.tube([[x-s*w*.36,y0+.2,Z-1.0],[x+s*w*.34,y0+11,Z-1.0]],.26,6,C.STL);b.tube([[x-s*w*.36,y0+1.4,Z-1.9],[x+s*w*.34,y0+12.2,Z-1.9]],.07,5,C.RUST);for(let k=0;k<16;k++){const u=k/16;b.box([x-s*w*.36+s*w*.70*u,y0+.3+11*u,Z-1.0],[.36,.06,.85],0,C.STL);}}
     for(let k=0,m=1+(q()*3|0);k<m;k++){const px=x+(q()-.5)*w*.72,rr=.16+q()*.34;b.tube([[px,0,Z-.5],[px,h*(.5+q()*.45),Z-.5]],rr,8,q()<.5?C.RUST:C.STL);b.box([px,6+q()*28,Z-.5],[rr*1.7,.5,rr*1.5],.06,C.DRK);}
     for(let k=0,m=2+(q()*4|0);k<m;k++){const a=1.0+q()*1.9,c=1.0+q()*2.4;b.box([x+(q()-.5)*(w-6),5+q()*(h-12),Z-.10],[a,c,.22+q()*.25],.06,q()<.4?C.RUST:q()<.6?C.CON2:C.MTL);}
     if(q()<.6)b.box([x+(q()-.5)*w*.4,3.1,Z-.05],[2.2,3.1,.25],.05,C.DRK); for(let k=0;k<3;k++)if(q()<.45)b.box([x+(q()-.5)*w*.7,7+q()*30,Z-.35],[.55,.12,.10],0,C.WARM);
     const tp=q(); if(tp<.34){b.box([x+(q()-.5)*3,h+2.0,-2.6],[2.0+q()*1.6,2.0,1.8],.10,q()<.5?C.CON2:C.MTL);b.tube([[x+2,h+2,-2.6],[x+2,h+7+q()*6,-2.6]],.10,5,C.STL);}else if(tp<.62)for(let k=0;k<5;k++){const s=.6+q()*1.3;b.box([x+(q()-.5)*w*.8,h+s*.4,(q()-.6)*8],[s,s*.5,s*.8],.10,C.SLAB,mul3(RY(q()*180),RZ((q()-.5)*30)));}
     if(q()<.4){const a=[x-w*.4,h-.5,Z-.4],c=[x+w*.55,h-3-q()*8,Z-.7];const p=[];for(let k=0;k<=10;k++){const u=k/10;p.push([a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u-5*u*(1-u)*(1+q()*.2),a[2]+(c[2]-a[2])*u]);}b.tube(p,.13,5,C.DRK);} }
    if(r()<.7)b.box([x+(r()-.5)*w*.5,14+r()*24,6.95]`]]);
R('js/shots4.mjs',[["const set=o=>[...land,...wall(o)];",`// what the column has walked over: shell craters with raised rims, broken road, wrecks, on both sides of the wall
 const litter=(()=>{const r=rng(6161),o=[];const put=(x,z,s,i,y=.22)=>o.push({mesh:'rub'+(r()*7|0),mat:'city',M:mul3(T(x,s*y,z),RY(r()*360),RX((r()-.5)*50),RZ((r()-.5)*50),S(s)),seed:i+900});
  for(let k=0;k<15;k++){const side=k%3===2,cx=(r()<.5?-1:1)*(16+r()*62),cz=side?Z4-22-r()*48:Z4+26+r()*105,R=3+r()*5.5,n=9+(r()*7|0);for(let i=0;i<n;i++){const a=i/n*6.283+r()*.4,q=R*(.85+r()*.35);put(cx+Math.cos(a)*q,cz+Math.sin(a)*q,.8+r()*1.7,k*20+i,.10);}}
  for(let k=0;k<110;k++){const x=(r()<.5?-1:1)*(13+r()*80),z=r()<.3?Z4-12-r()*62:Z4+14+r()*130;put(x,z,.35+r()*r()*2.6,400+k,.12);}
  for(let k=0;k<22;k++){const x=(r()<.5?-1:1)*(15+r()*66),z=k%3===0?Z4-16-r()*50:Z4+22+r()*110,u=r()<.3;o.push({mesh:'car'+(k%2),mat:'car'+(k%4),M:mul3(T(x,u?1.4:0,z),RY(r()*360),RZ(u?178:0)),seed:k+60,cus:[0,.8,0,0]});}return o;})();
 const set=o=>[...land,...(o?.litter?litter:[]),...wall(o)];`],
["95,66),ex:set(),lights:[...fireL(t),nf([-18,64,Z4-30]","95,66),ex:set({litter:1}),lights:[...fireL(t),nf([-18,64,Z4-30]"],["...set({noSeg:t>TW+.10})","...set({noSeg:t>TW+.10,litter:1})"]]);
