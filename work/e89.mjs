import R from './ed.mjs';
R('core/mat.h',[["    else base=base*(.55f+.3f*n1); break; }\n  case 13:",`    else base=base*(.55f+.3f*n1);
    if(wall&&I.cus[3]>0){ // shelled: whole rooms torn open, floor slabs left hanging in the dark, soot climbing above each hole
      float cxn=((float)cx+.5f)*.13f,cyn=((float)cy+.5f)*.16f,sd=(float)(I.seed%41)+3.3f; float q=fbm(v3(cxn,cyn,sd),3)+.16f*(u01(hashu(h+77))-.5f)+.10f*noise3(v3(u*.9f,po.y*.9f,sd)); float q2=fbm(v3(cxn,cyn-.35f,sd),3); float so=sstep(.0f,.22f,fmax_(q,q2))*I.cus[3];
      base=base*(1-.72f*so); s.emis=s.emis*(1-so); if(q>.15f){ s.emis=v3(0); bool slab=fy<.13f; float bar=fract(u*.8f+.3f*noise3(v3(u,po.y,sd))); base=slab?v3(.17f,.155f,.14f)*(.7f+.5f*u01(h)):(bar<.05f?v3(.05f,.035f,.03f):v3(.006f,.006f,.007f)); rough=.95f; spec=.02f; nObj=slab?norm(no+v3(0,.5f,0)):no; if(!slab&&u01(hashu(h+55))<.10f)s.emis=v3(1.f,.34f,.08f)*(.5f+1.2f*sat(noise3(v3(u*.7f,po.y*.7f-G.time*.8f,sd))+.3f)); } }
    break; }
  case 13:`]]);
R('js/sets4.mjs',[["{ const b=new B(); stretch(b,20,80,true); const EDGE=[];",`{ const b=new B(); stretch(b,20,80,true);
   // what still hangs on the torn end: a snapped gangway, burst pipes, plates and drooping cable, both faces
   for(const s of[-1,1]){const z=s*6.25; for(const [x,y0,y1,rr] of[[31,0,27,.42],[33.2,0,38,.24],[37,3,40,.55],[40.5,0,33,.3]]){b.tube([[x,y0,z],[x,y1-2,z],[x-1.2-rr,y1,z+s*.9]],rr,8,rr>.35?C.RUST:C.STL);for(let y=y0+4;y<y1-3;y+=7)b.box([x,y,z],[rr*1.6,.35,rr*1.4],.05,C.DRK);}
    for(const [y,x0] of[[9,27],[20,30],[31,33]]){b.box([(x0+43)/2,y,z+s*1.0],[(43-x0)/2,.14,1.1],.03,C.STL);b.tube([[43,y+1.1,z+s*2],[x0+2,y+1.1,z+s*2],[x0-1.6,y-.8,z+s*2.6]],.07,5,C.RUST);for(let x=x0+1;x<43;x+=2.6)b.tube([[x,y,z+s*2],[x,y+1.1,z+s*2]],.06,5,C.STL);}
    for(let k=0;k<11;k++)b.box([28+((k*37)%15),3+k*3.4,z-s*.25],[.9+(k%3)*.7,1.0+(k%4)*.55,.30],.06,k%3?C.MTL:C.RUST);
    for(let k=0;k<4;k++){const p=[];for(let i=0;i<=9;i++){const u=i/9;p.push([42-(12+k*2)*u,40-k*6-(9+k*2)*u*u-4*u*(1-u),z+s*(.6+.5*u)]);}b.tube(p,.11,5,C.DRK);} }
   const EDGE=[];`]]);
R('js/shots4.mjs',[["ex:[...set(),...s.deb.out(t),...sword(d.SW,{e:1.2+1.2*cut","ex:[...set({litter:1}),...s.deb.out(t),...sword(d.SW,{e:1.2+1.2*cut"],["nf([-9,10,Z4-4],[120,74,44],1.4),...fireL(t)]","nf([-9,10,Z4-4],[120,74,44],1.4),nf([12,9,Z4-19],[1150,640,300],1.2),...fireL(t)]"]]);
