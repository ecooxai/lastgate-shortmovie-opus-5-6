#pragma once
#include "mat.h"
struct SkyP{ float zen[3],hor[3],cloudLit[3],cloudDark[3],sunDir[3],sunCol[3],glow[3]; float glowAz,glowW,cover,seed,sunTight,scale,bolt,boltAz; float gnd[3]; float haze,puff; };
static float billow(V3 p,int oct,float gain=.5f){ float a=.5f,s=0; for(int i=0;i<oct;i++){ s+=a*(.42f-fabs_(noise3(p))*1.7f); p=v3(p.x*2.07f+11.1f,p.y*2.07f-5.7f,p.z*2.07f+23.3f); a*=gain; } return s*1.5f; }
static float puffN(V3 q,int oct){ return fbm(q*.62f+v3(3),4)*.85f+billow(q*1.35f,oct,.52f)*.62f; }
static SkyP K; EXPORT SkyP*sky_ptr(){return &K;} EXPORT int sky_size(){return sizeof(SkyP);}
EXPORT void bake_sky(int row){ int W=g_ew,H=g_eh; float v=(row+.5f)/H*PI; float cy=fcos(v),sy=fsin(v); for(int x=0;x<W;x++){ float u=((x+.5f)/W-.5f)*2*PI; V3 d=v3(fsin(u)*sy,cy,fcos(u)*sy); V3 c; float y=d.y; V3 sd=v3(K.sunDir); float sc=fmax_(dot(d,sd),0);
   V3 base=mix(v3(K.hor),v3(K.zen),sstep(-.02f,.55f,y)); base+=v3(K.sunCol)*(fpow(sc,K.sunTight)*1.f+fpow(sc,6.f)*.10f); c=base;
   if(y>-.02f){ float k=1/(y+.14f)*K.scale; V3 p=v3(d.x*k+K.seed,d.z*k,K.seed*.3f); V3 w=v3(fbm(p*.9f+v3(5),4),fbm(p*.9f+v3(19),4),0); V3 q=p+w*.9f; float n=fbm(q*1.05f,7,0,.54f); float n2=fbm(q*2.6f+v3(40),6,0,.55f); float dn=sstep(-.42f+(1-K.cover)*.75f,.42f+(1-K.cover)*.5f,n+.22f*n2); float relief=sat(.5f+n2*.9f-n*.5f); if(K.puff>0){ V3 qp=v3(p.x*.9f,p.y*1.5f,p.z)+w*.16f; float m=puffN(qp,7); float th=.34f-K.cover*.75f; dn=mixf(dn,sstep(th,th+.34f,m)*(.80f+.20f*sstep(th+.2f,th+.8f,m)),K.puff); n=mixf(n,m,K.puff); relief=mixf(relief,sat(.35f+(m-th)*.55f+billow(qp*5.f,4)*.5f),K.puff); } V3 e=norm(v3(K.sunDir)); V3 q2=q+v3(e.x,e.z,0)*.10f; float dd=sat((n-fbm(q2*1.05f,5,0,.54f))*2.2f+.35f); if(K.puff>0){ V3 qp=v3(p.x*.9f,p.y*1.5f,p.z)+w*.16f+v3(e.x,e.z,0)*.13f; dd=mixf(dd,sat((n-puffN(qp,5))*1.9f+.38f),K.puff); } V3 cc=mix(v3(K.cloudDark),v3(K.cloudLit),relief*.65f+dd*.45f); cc+=v3(K.sunCol)*(fpow(sc,3.f)*.22f*dd*(1-dn*.6f)); 
     float az=u-K.glowAz; az-=6.2831853f*ffloor(az/6.2831853f+.5f); float g=fexp(-sq(az/K.glowW))*fexp(-fmax_(y,0)*3.2f); cc+=v3(K.glow)*(g*(.35f+relief*1.1f)); if(K.bolt>0){ float b=u-K.boltAz; b-=6.2831853f*ffloor(b/6.2831853f+.5f); cc+=v3(.75f,.85f,1.2f)*(K.bolt*fexp(-sq(b/.45f)-sq((y-.28f)/.3f))*(.25f+relief*relief*2.2f)); }
     c=mix(base,cc,dn*(1-K.haze*fexp(-fmax_(y,0)*9.f))); float hz=fexp(-fmax_(y,0)*10.f); c=mix(c,v3(K.hor)+v3(K.glow)*g*.8f+v3(K.sunCol)*fpow(sc,5.f)*.12f,hz*K.haze); }
   else c=v3(K.gnd);
   float*o=g_env+3*(row*W+x); o[0]=c.x;o[1]=c.y;o[2]=c.z; } }
