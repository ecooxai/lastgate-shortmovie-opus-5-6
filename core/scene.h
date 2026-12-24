#pragma once
#include "bvh.h"
struct Inst{ float m0[12],m1[12],inv[12],mp[12],mn[12]; int mesh; int mat; u32 flags; u32 seed; float cus[4]; }; // flags 1=moving 2=no shadow 4=invisible to camera 8=hidden
struct Ray{ V3 o,d; float t; float time; };
struct Hit{ u32 inst,tri; float u,v; };
struct Light{ int type; float p[3],p1[3],r; float e[3]; float range; int inst; float pad[3]; }; // 0 sphere 1 capsule 2 rect(p center, p1 = half u, axis v in pad*, r = normal sided) 3 directional(p dir, r=cone)
struct Cam{ float pos0[3],pos1[3],r0[9],r1[9]; float tanx,tany,aper,focus; float prevPos[3],prevR[9],nextPos[3],nextR[9]; float shutter; float squeeze; };
static Mesh g_mesh[2048]; static Inst*g_inst=0; static int g_nInst=0; static Node4*g_tlas=0; static Light g_light[256]; static int g_nLight=0; static Cam g_cam;
EXPORT Mesh* mesh_ptr(int i){return &g_mesh[i];} EXPORT int mesh_size(){return sizeof(Mesh);} EXPORT int inst_size(){return sizeof(Inst);} EXPORT int light_size(){return sizeof(Light);} EXPORT Light* light_ptr(){return g_light;} EXPORT void set_nlight(int n){g_nLight=n;} EXPORT Cam*cam_ptr(){return &g_cam;} EXPORT int cam_size(){return sizeof(Cam);}
EXPORT void set_inst(Inst*p,int n){g_inst=p;g_nInst=n;}
EXPORT void build_tlas(int tid){ int n=g_nInst; u8*sc=g_scratch[tid]; Prim*P=(Prim*)sc; BN*bn=(BN*)(sc+sizeof(Prim)*(usize)n); int m=0;
  for(int i=0;i<n;i++){ Inst&I=g_inst[i]; if(I.flags&8)continue; Mesh&M=g_mesh[I.mesh]; if(!M.nodes)continue; V3 lo=v3(INF),hi=v3(-INF); invAff(I.m0,I.inv); bool mv=false; for(int k=0;k<12;k++)if(I.m0[k]!=I.m1[k])mv=true; if(mv)I.flags|=1; else I.flags&=~1u;
    for(int c=0;c<8;c++){V3 p=v3(c&1?M.bmax[0]:M.bmin[0],c&2?M.bmax[1]:M.bmin[1],c&4?M.bmax[2]:M.bmin[2]); V3 q=xfP(I.m0,p);lo=vmin(lo,q);hi=vmax(hi,q); if(mv){q=xfP(I.m1,p);lo=vmin(lo,q);hi=vmax(hi,q);}} P[m].lo=lo;P[m].hi=hi;P[m].c=(lo+hi)*.5f;P[m].id=i;m++; }
  build2(P,m,bn,1); g_tlas=(Node4*)alloc_f(sizeof(Node4)*(m+1)); collapse(bn,g_tlas,[&](u32 s,u32 c)->u32{return P[s].id;}); }
struct TRay{ v128_t ox,oy,oz,ix,iy,iz,dx,dy,dz,px,py,pz; int sx,sy,sz; };
#define FM(a,b,c) wasm_f32x4_relaxed_madd(a,b,c)
INL float safeInv(float d){return 1.f/(fabs_(d)<1e-12f?(d<0?-1e-12f:1e-12f):d);}
INL void prep(TRay&R,V3 o,V3 d){ V3 i=v3(safeInv(d.x),safeInv(d.y),safeInv(d.z)); R.ix=wasm_f32x4_splat(i.x);R.iy=wasm_f32x4_splat(i.y);R.iz=wasm_f32x4_splat(i.z);R.ox=wasm_f32x4_splat(o.x);R.oy=wasm_f32x4_splat(o.y);R.oz=wasm_f32x4_splat(o.z);R.dx=wasm_f32x4_splat(d.x);R.dy=wasm_f32x4_splat(d.y);R.dz=wasm_f32x4_splat(d.z);R.px=wasm_f32x4_splat(-o.x*i.x);R.py=wasm_f32x4_splat(-o.y*i.y);R.pz=wasm_f32x4_splat(-o.z*i.z);R.sx=i.x<0?3:0;R.sy=i.y<0?3:0;R.sz=i.z<0?3:0; }
#define VL(p) wasm_v128_load(p)
INL int boxes(const Node4&N,const TRay&R,float tmax,float*tn){
  v128_t t0x=FM(VL(N.b[0+R.sx]),R.ix,R.px), t1x=FM(VL(N.b[3-R.sx]),R.ix,R.px);
  v128_t t0y=FM(VL(N.b[1+R.sy]),R.iy,R.py), t1y=FM(VL(N.b[4-R.sy]),R.iy,R.py);
  v128_t t0z=FM(VL(N.b[2+R.sz]),R.iz,R.pz), t1z=FM(VL(N.b[5-R.sz]),R.iz,R.pz);
  v128_t a=wasm_f32x4_relaxed_max(wasm_f32x4_relaxed_max(t0x,t0y),wasm_f32x4_relaxed_max(t0z,wasm_f32x4_const_splat(0))), b=wasm_f32x4_relaxed_min(wasm_f32x4_relaxed_min(t1x,t1y),wasm_f32x4_relaxed_min(t1z,wasm_f32x4_splat(tmax)));
  wasm_v128_store(tn,a); return wasm_i32x4_bitmask(wasm_f32x4_le(a,b)); }
// returns lane or -1
INL int tri4(const v128_t*T,const TRay&R,float tmin,float&t,float&u,float&v){
  v128_t sx=wasm_f32x4_sub(R.ox,T[0]),sy=wasm_f32x4_sub(R.oy,T[1]),sz=wasm_f32x4_sub(R.oz,T[2]); const v128_t &e1x=T[3],&e1y=T[4],&e1z=T[5],&e2x=T[6],&e2y=T[7],&e2z=T[8];
#define CR(a,b,c,d) wasm_f32x4_relaxed_nmadd(c,d,wasm_f32x4_mul(a,b))
#define DT(ax,ay,az,bx,by,bz) FM(ax,bx,FM(ay,by,wasm_f32x4_mul(az,bz)))
  v128_t px=CR(R.dy,e2z,R.dz,e2y),py=CR(R.dz,e2x,R.dx,e2z),pz=CR(R.dx,e2y,R.dy,e2x); v128_t det=DT(e1x,e1y,e1z,px,py,pz); v128_t inv=wasm_f32x4_div(wasm_f32x4_const_splat(1),det);
  v128_t U=wasm_f32x4_mul(DT(sx,sy,sz,px,py,pz),inv); v128_t qx=CR(sy,e1z,sz,e1y),qy=CR(sz,e1x,sx,e1z),qz=CR(sx,e1y,sy,e1x); v128_t V=wasm_f32x4_mul(DT(R.dx,R.dy,R.dz,qx,qy,qz),inv); v128_t D=wasm_f32x4_mul(DT(e2x,e2y,e2z,qx,qy,qz),inv);
  const v128_t z=wasm_f32x4_const_splat(-1e-6f); v128_t m=wasm_v128_and(wasm_v128_and(wasm_f32x4_ge(U,z),wasm_f32x4_ge(V,z)),wasm_v128_and(wasm_f32x4_le(wasm_f32x4_add(U,V),wasm_f32x4_const_splat(1.000001f)),wasm_v128_and(wasm_f32x4_gt(D,wasm_f32x4_splat(tmin)),wasm_f32x4_lt(D,wasm_f32x4_splat(t)))));
  int b=wasm_i32x4_bitmask(m); if(!b)return -1; float d[4],uu[4],vv[4]; wasm_v128_store(d,D);wasm_v128_store(uu,U);wasm_v128_store(vv,V); int best=-1; for(int i=0;i<4;i++)if((b>>i&1)&&d[i]<t){t=d[i];best=i;} if(best>=0){u=uu[best];v=vv[best];} return best; }
INL void instRay(const Inst&I,const Ray&r,V3&o,V3&d,float*im){ if(I.flags&1){ float m[12]; for(int k=0;k<12;k++)m[k]=I.m0[k]+(I.m1[k]-I.m0[k])*r.time; invAff(m,im); o=xfP(im,r.o);d=xfV(im,r.d);} else {o=xfP(I.inv,r.o);d=xfV(I.inv,r.d);} }
template<bool ANY> static bool traceMesh(const Mesh&M,V3 o,V3 d,float time,float&t,Hit&h,float tmin){
  TRay R; prep(R,o,d); u32 st[64]; int sp=0; u32 cur=0; bool hit=false; float tn[4] __attribute__((aligned(16))); struct{float t;}dummy;(void)dummy; float stt[64];
  for(;;){ const Node4&N=M.nodes[cur]; int m=boxes(N,R,t,tn); u32 nx[4];float nt[4];int n=0;
    while(m){int i=__builtin_ctz(m);m&=m-1; if(N.cnt[i]==1){ const Tri4&T=M.tris[N.child[i]]; float u,v; int k; if(M.tris1){ v128_t L[9]; const Tri4&T1=M.tris1[N.child[i]]; v128_t tm=wasm_f32x4_splat(time); for(int q=0;q<9;q++){v128_t a=((const v128_t*)&T)[q],b=((const v128_t*)&T1)[q];L[q]=wasm_f32x4_add(a,wasm_f32x4_mul(wasm_f32x4_sub(b,a),tm));} k=tri4(L,R,tmin,t,u,v);} else k=tri4((const v128_t*)&T,R,tmin,t,u,v); if(k>=0){hit=true;if(ANY)return true;h.tri=T.id[k];h.u=u;h.v=v;} }
      else { float ti=tn[i]; int j=n++; while(j>0&&nt[j-1]<ti){nt[j]=nt[j-1];nx[j]=nx[j-1];j--;} nt[j]=ti;nx[j]=N.child[i]; } }
    for(int i=0;i<n;i++){st[sp]=nx[i];stt[sp++]=nt[i];}
    for(;;){ if(!sp)return hit; sp--; if(stt[sp]<=t){cur=st[sp];break;} } } }
template<bool ANY> static bool trace(Ray&r,Hit&h,u32 skipFlags,float tmin=0){
  if(!g_nInst)return false; TRay R; prep(R,r.o,r.d); u32 st[96]; float stt[96]; int sp=0; u32 cur=0; bool hit=false; float tn[4] __attribute__((aligned(16)));
  for(;;){ const Node4&N=g_tlas[cur]; int m=boxes(N,R,r.t,tn); u32 nx[4];float nt[4];int n=0; while(m){int i=__builtin_ctz(m);m&=m-1; float ti=tn[i]; int j=n++; while(j>0&&nt[j-1]<ti){nt[j]=nt[j-1];nx[j]=nx[j-1];j--;} nt[j]=ti; nx[j]=N.child[i]|(N.cnt[i]<<31);} for(int i=0;i<n;i++){st[sp]=nx[i];stt[sp++]=nt[i];}
    for(;;){ if(!sp)return hit; sp--; if(stt[sp]>r.t)continue; u32 c=st[sp]; if(c>>31){ c&=0x7fffffff; const Inst&I=g_inst[c]; if(I.flags&skipFlags)continue; V3 o,d;float im[12]; instRay(I,r,o,d,im); if(traceMesh<ANY>(g_mesh[I.mesh],o,d,r.time,r.t,h,tmin)){hit=true;if(ANY)return true;h.inst=c;} } else {cur=c;break;} } } }
