import R from './ed.mjs';
R('core/mat.h',[["base=mix(base,v3(.070f,.050f,.040f),mk*gr*bd);","if(bd>.45f)mk*=.16f+.62f*sstep(.0f,.24f,fbm(po*58.f+v3(5,1,8),4,fw*58)+.5f*fbm(po*210.f+v3(2,7,3),3,fw*210)); base=mix(base,v3(.070f,.050f,.040f),mk*gr*bd);"]]);
R('js/shots2.mjs',[["const seat=mul3(M,T(-.25*of,-.18+.95*of,-.55-.55*of),RY(180),RX(-34*of));","const seat=mm(T(-.15*of,1.35*of,-.5*of),mul3(M,T(0,-.18,-.55),RY(180),RX(-34*of)));"]]);
R('js/shots5.mjs',[["{p:[-.46,1.0,.34],d:[-.30,-.42,.86]}","{p:[.10,1.0,.42],d:[.84,.16,-.50]}"],["lerp(1,.92,wm),lerp(1.14,.42,wm)","lerp(1,.70,wm),lerp(1.14,.36,wm)"],["lerp(1,.88,wm),lerp(.92,.36,wm)","lerp(1,.70,wm),lerp(.92,.30,wm)"],["exposure:lerp(1.02,.72,wm)","exposure:lerp(1.02,.80,wm)"]]);
