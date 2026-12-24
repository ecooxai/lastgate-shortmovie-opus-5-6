import R from './ed.mjs';
R('core/render.h',[["{ float e=1-fabs_(dot(s.N,d)); s.emis+=v3(G.rim)*(e*e*sstep(.25f,.95f,e)*(.30f+.70f*sat(s.N.y*.6f+.55f))); }","{ /* step a little way outward across the picture: only where that leaves the soldier is this the outer edge */ V3 q=s.N-d*dot(s.N,d); float ql=fsqrt(dot(q,q)); if(ql>.2f){ float rw=fmax_(.016f,tm*cone*4.f)*r.next(); Ray pr{co+q*(rw/ql),d,1e5f,time}; Hit ph; bool in=trace<false>(pr,ph,4|8,1e-4f)&&(g_inst[ph.inst].flags&128)&&pr.t<tm-pre+.6f; if(!in) s.emis+=v3(G.rim)*(ql*(.35f+.65f*sat(s.N.y*.6f+.55f))); } }"]]);
R('js/film_core.mjs',[["flags:o.rim?192:64}","flags:64}"]]);
R('js/shots4.mjs',[["c:[26,13,5],r:.005,seed:6","c:[64,30,10],r:.0065,seed:6"],["put(x,z,.35+r()*r()*2.6,400+k,.12)","put(x,z,.22+r()**5*5.2,400+k,.12)"]]);
R('js/shots5.mjs',[["fov:key([[128.4,.70],[130,.78]","fov:key([[128.4,.70],[130,.78]"],
["armL:{sh:[-60+30*Math.sin(u*11)+34*wh(u),0,80-46*wh(u)],el:24+84*Math.max(0,wh(u)),","armL:{sh:[-60+30*Math.sin(u*11)+34*wh(u)-70*tr(u),0,80-46*wh(u)-20*tr(u)],el:24+84*Math.max(0,wh(u))+18*tr(u),"],
["armR:{sh:[-40-30*Math.sin(u*11)-22*wh(u),0,84-30*wh(u)],el:24+62*Math.max(0,wh(u)),","armR:{sh:[-40-30*Math.sin(u*11)-22*wh(u)+30*tr(u),0,84-30*wh(u)-44*tr(u)],el:24+62*Math.max(0,wh(u))+72*tr(u),"],
["head:[-10+42*wh(u),0,0]","head:[-10+42*wh(u)+16*tr(u),-38*tr(u),12*tr(u)]"],
["legL:{p:[.2,.2+.34*wh(u),.3-.3*Math.sin(u*8)+.12*wh(u)]","legL:{p:[.2,.2+.34*wh(u)+.30*tr(u),.3-.3*Math.sin(u*8)+.12*wh(u)+.22*tr(u)]"],
["legR:{p:[-.2,.05+.40*wh(u),-.4+.3*Math.sin(u*8)+.38*wh(u)]","legR:{p:[-.2,.05+.40*wh(u)+.12*tr(u),-.4+.3*Math.sin(u*8)+.38*wh(u)-.34*tr(u)]"],
["const wh=u=>","const tr=u=>ss(.42,.72,u); const wh=u=>"]]);
