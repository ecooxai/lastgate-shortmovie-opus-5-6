#pragma once
#include "math.h"
// ---------- memory: persistent + frame arena, bump allocated, shared by all threads
extern u8 __heap_base; 
static usize g_persist=0,g_persistEnd=0,g_frame=0,g_frame0=0,g_frameEnd=0;
static volatile int g_oom=0;
INL void* bump(usize&p,usize end,usize n){ n=(n+63)&~(usize)63; usize r=__atomic_fetch_add(&p,n,__ATOMIC_RELAXED); if(r+n>end){g_oom=1; __builtin_trap();} return (void*)r; }
EXPORT void mem_init(usize base,usize persist,usize frame){ g_persist=(base+63)&~63ul; g_persistEnd=base+persist; g_frame=g_frame0=(g_persistEnd+63)&~63ul; g_frameEnd=g_frame0+frame; }
EXPORT void* alloc_p(usize n){return bump(g_persist,g_persistEnd,n);} EXPORT void* alloc_f(usize n){return bump(g_frame,g_frameEnd,n);} EXPORT void frame_reset(){g_frame=g_frame0;}
EXPORT usize mem_used(int f){return f?g_frame-g_frame0:g_persist;}
struct Node4{ float b[6][4]; u32 child[4]; u32 cnt[4]; }; // b: minx miny minz maxx maxy maxz ; child: node index or leaf start ; cnt 0=inner,>0 leaf count, 0xffffffff empty
struct Tri4{ float v0[3][4],e1[3][4],e2[3][4]; u32 id[4]; };
struct Mesh{ Node4*nodes; Tri4*tris; Tri4*tris1; float*pos,*nrm,*attr; u32*idx; u16*mat; float*pos1,*nrm1; u32 nv,nt,nNodes,flags; float bmin[3],bmax[3]; };
struct Prim{ V3 lo; u32 id; V3 hi; u32 pad; V3 c; u32 pad2; };
struct BN{ V3 lo,hi; u32 l,r,start,cnt; };
INL float area(V3 lo,V3 hi){V3 d=hi-lo; if(d.x<0)return 0; return d.x*d.y+d.y*d.z+d.z*d.x;}
// builds binary SAH into bn, returns count. leafMax prims per leaf (4 for tris, 1 for instances)
static u32 build2(Prim*P,u32 n,BN*bn,int leafMax){
  u32 stack[128]; int sp=0; u32 nn=1; bn[0].start=0;bn[0].cnt=n; stack[sp++]=0;
  while(sp){ u32 ni=stack[--sp]; BN&N=bn[ni]; u32 s=N.start,c=N.cnt; V3 lo=v3(INF),hi=v3(-INF),cl=v3(INF),ch=v3(-INF); for(u32 i=s;i<s+c;i++){lo=vmin(lo,P[i].lo);hi=vmax(hi,P[i].hi);cl=vmin(cl,P[i].c);ch=vmax(ch,P[i].c);} N.lo=lo;N.hi=hi;N.l=N.r=0; if((int)c<=leafMax)continue;
    const int B=16; float best=INF;int bax=-1,bb=0; V3 e=ch-cl;
    for(int ax=0;ax<3;ax++){ float ex=(&e.x)[ax]; if(ex<1e-9f)continue; float k=B*0.9999f/ex,o=(&cl.x)[ax]; V3 blo[B],bhi[B]; u32 bc[B]; for(int i=0;i<B;i++){blo[i]=v3(INF);bhi[i]=v3(-INF);bc[i]=0;}
      for(u32 i=s;i<s+c;i++){int b=(int)(((&P[i].c.x)[ax]-o)*k);bc[b]++;blo[b]=vmin(blo[b],P[i].lo);bhi[b]=vmax(bhi[b],P[i].hi);}
      float ra[B];u32 rc[B];V3 l=v3(INF),h=v3(-INF);u32 q=0;for(int i=B-1;i>0;i--){l=vmin(l,blo[i]);h=vmax(h,bhi[i]);q+=bc[i];ra[i]=area(l,h);rc[i]=q;} l=v3(INF);h=v3(-INF);q=0;
      for(int i=0;i<B-1;i++){l=vmin(l,blo[i]);h=vmax(h,bhi[i]);q+=bc[i]; if(!q||!rc[i+1])continue; float cost=area(l,h)*((q+3)/4)+ra[i+1]*((rc[i+1]+3)/4); if(cost<best){best=cost;bax=ax;bb=i;}} }
    u32 mid; if(bax<0) mid=s+c/2; else { float k=B*0.9999f/(&e.x)[bax],o=(&cl.x)[bax]; u32 i=s,j=s+c; while(i<j){ if((int)(((&P[i].c.x)[bax]-o)*k)<=bb)i++; else {Prim t=P[i];P[i]=P[--j];P[j]=t;} } mid=i; if(mid==s||mid==s+c)mid=s+c/2; }
    u32 a=nn;nn+=2;N.l=a;N.r=a+1;bn[a].start=s;bn[a].cnt=mid-s;bn[a+1].start=mid;bn[a+1].cnt=s+c-mid; if(sp>124)__builtin_trap(); stack[sp++]=a;stack[sp++]=a+1; }
  return nn; }
// collapse to 4-wide. leafFn(start,count)->leaf ref
template<class F> static u32 collapse(BN*bn,Node4*out,F leaf){ struct It{u32 b,o;}; It st[256]; int sp=0; u32 no=1; st[sp++]={0,0};
  while(sp){ It it=st[--sp]; u32 ch[4]; int nc=0; if(bn[it.b].l==0) ch[nc++]=it.b; else {ch[nc++]=bn[it.b].l;ch[nc++]=bn[it.b].r;}
    while(nc<4){int bi=-1;float ba=-1;for(int i=0;i<nc;i++)if(bn[ch[i]].l){float a=area(bn[ch[i]].lo,bn[ch[i]].hi);if(a>ba){ba=a;bi=i;}} if(bi<0)break; u32 b=ch[bi];ch[bi]=bn[b].l;ch[nc++]=bn[b].r;}
    Node4&N=out[it.o]; for(int i=0;i<4;i++){ if(i<nc){BN&b=bn[ch[i]]; float ex=1e-6f; for(int k=0;k<3;k++){ float l=(&b.lo.x)[k],h=(&b.hi.x)[k]; N.b[k][i]=l-ex-fabs_(l)*1e-6f; N.b[k+3][i]=h+ex+fabs_(h)*1e-6f;} if(b.l){N.child[i]=no;N.cnt[i]=0;st[sp++]={ch[i],no};no++;}else{N.child[i]=leaf(b.start,b.cnt);N.cnt[i]=1;}} else {for(int k=0;k<3;k++){N.b[k][i]=INF;N.b[k+3][i]=-INF;}N.child[i]=0;N.cnt[i]=2;} } }
  return no; }
static void fillTri(Tri4&T,int k,const float*pos,const u32*ix,u32 id){ V3 a=v3(pos+3*ix[0]),b=v3(pos+3*ix[1]),c=v3(pos+3*ix[2]); V3 e1=b-a,e2=c-a; for(int j=0;j<3;j++){T.v0[j][k]=(&a.x)[j];T.e1[j][k]=(&e1.x)[j];T.e2[j][k]=(&e2.x)[j];} T.id[k]=id; }
// scratch per thread
static u8* g_scratch[16]; static usize g_scratchSize=0;
EXPORT void set_scratch(int t,u8*p,usize n){g_scratch[t]=p;g_scratchSize=n;}
static void buildMesh(Mesh&M,int tid,int persist){
  u32 n=M.nt; u8*sc=g_scratch[tid]; Prim*P=(Prim*)sc; BN*bn=(BN*)(sc+sizeof(Prim)*(usize)n); usize need=sizeof(Prim)*(usize)n+sizeof(BN)*2*(usize)n; if(need+sizeof(Node4)*(usize)n*0>g_scratchSize) __builtin_trap();
  bool mo=M.pos1!=0; V3 bl=v3(INF),bh=v3(-INF);
  for(u32 i=0;i<n;i++){ u32*ix=M.idx+3*i; V3 a=v3(M.pos+3*ix[0]),b=v3(M.pos+3*ix[1]),c=v3(M.pos+3*ix[2]); V3 lo=vmin(a,vmin(b,c)),hi=vmax(a,vmax(b,c)); if(mo){a=v3(M.pos1+3*ix[0]);b=v3(M.pos1+3*ix[1]);c=v3(M.pos1+3*ix[2]);lo=vmin(lo,vmin(a,vmin(b,c)));hi=vmax(hi,vmax(a,vmax(b,c)));} P[i].lo=lo;P[i].hi=hi;P[i].c=(lo+hi)*.5f;P[i].id=i; bl=vmin(bl,lo);bh=vmax(bh,hi);}
  for(int k=0;k<3;k++){M.bmin[k]=(&bl.x)[k];M.bmax[k]=(&bh.x)[k];}
  u32 nb=build2(P,n,bn,4); u32 leaves=0; for(u32 i=0;i<nb;i++)if(!bn[i].l)leaves++;
  auto al=[&](usize s){return persist?alloc_p(s):alloc_f(s);};
  M.tris=(Tri4*)al(sizeof(Tri4)*leaves); M.tris1=mo?(Tri4*)al(sizeof(Tri4)*leaves):0; M.nodes=(Node4*)al(sizeof(Node4)*(leaves+1)); u32 nl=0;
  M.nNodes=collapse(bn,M.nodes,[&](u32 s,u32 c)->u32{ Tri4&T=M.tris[nl]; for(u32 k=0;k<4;k++){ u32 id=P[s+(k<c?k:0)].id; fillTri(T,k,M.pos,M.idx+3*id,id); if(mo)fillTri(M.tris1[nl],k,M.pos1,M.idx+3*id,id);} return nl++; });
}
