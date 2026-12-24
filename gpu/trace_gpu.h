 // both levels of the tree in one loop with one stack: neighbouring rays stay in step far better on a GPU than with nested loops
 void lerpInv(device const Inst&I,float time,thread float*im){ if(I.flags&1){ float m[12]; for(int k=0;k<12;k++)m[k]=I.m0[k]+(I.m1[k]-I.m0[k])*time; invAff(m,im);} else for(int k=0;k<12;k++)im[k]=I.inv[k]; }
#ifndef WALK
#define WALK while
#endif
 // Triangles and instances wait on the stack like nodes do, so the threads of a SIMD group walk nodes together and then test triangles together
#ifndef TSORT
#define TSORT 0
#endif
 template<bool ANY> NOINL bool trace(thread Ray&r,thread Hit&h,u32 skipFlags,float tmin=0){ if(!g_nInst)return false; const TR Wd=prep(r.o,r.d); TR R=Wd; u32 st[STACK]; float stt[STACK]; int sp=0,base=-1; u32 cur=0,ci=0; bool hit=false,go=true; float tb=r.t; device const Node4*nodes=g_tlas; device const Tri4*T0=0,*T1=0; bool mo=false;
  for(;;){
   WALK(go){ device const Node4&N=nodes[cur]; const bool sx=R.i.x<0,sy=R.i.y<0,sz=R.i.z<0;
    metal::float4 a=metal::max(metal::max(metal::float4(N.b[sx?3:0])*R.i.x+R.ip.x,metal::float4(N.b[sy?4:1])*R.i.y+R.ip.y),metal::max(metal::float4(N.b[sz?5:2])*R.i.z+R.ip.z,0.f));
    metal::float4 b=metal::min(metal::min(metal::float4(N.b[sx?0:3])*R.i.x+R.ip.x,metal::float4(N.b[sy?1:4])*R.i.y+R.ip.y),metal::min(metal::float4(N.b[sz?2:5])*R.i.z+R.ip.z,tb)); metal::bool4 m=a<=b;
    if(metal::any(m)){ metal::uint4 cn=metal::uint4(N.cnt[0],N.cnt[1],N.cnt[2],N.cnt[3]),ch=metal::uint4(N.child[0],N.child[1],N.child[2],N.child[3])|(cn<<31); m=m&(cn!=2u); const int s0=sp;
     for(int i=0;i<4;i++){ if(!m[i])continue; float ti=a[i]; int j=sp++; if(!ANY||TSORT)while(j>s0&&stt[j-1]<ti){stt[j]=stt[j-1];st[j]=st[j-1];j--;} stt[j]=ti;st[j]=ch[i]; } }
    go=false; if(sp>0&&sp!=base&&!(st[sp-1]>>31)){ sp--; if(stt[sp]<=tb){cur=st[sp];go=true;} } }
   if(sp==base){base=-1;R=Wd;nodes=g_tlas;} if(!sp){r.t=tb;return hit;} sp--; if(stt[sp]>tb)continue; u32 c=st[sp]; if(!(c>>31)){cur=c;go=true;continue;} c&=0x7fffffffu;
   if(base>=0){ metal::float4 L[9]; for(int q=0;q<9;q++)L[q]=T0[c].v[q]; if(mo)for(int q=0;q<9;q++)L[q]+=(metal::float4(T1[c].v[q])-L[q])*r.time;
     metal::float4 sx_=R.o.x-L[0],sy_=R.o.y-L[1],sz_=R.o.z-L[2]; metal::float4 px=R.d.y*L[8]-R.d.z*L[7],py=R.d.z*L[6]-R.d.x*L[8],pz=R.d.x*L[7]-R.d.y*L[6]; metal::float4 inv=1.f/(L[3]*px+L[4]*py+L[5]*pz);
     metal::float4 U=(sx_*px+sy_*py+sz_*pz)*inv,qx=sy_*L[5]-sz_*L[4],qy=sz_*L[3]-sx_*L[5],qz=sx_*L[4]-sy_*L[3],V=(R.d.x*qx+R.d.y*qy+R.d.z*qz)*inv,D=(L[6]*qx+L[7]*qy+L[8]*qz)*inv;
     metal::bool4 ok=(U>=-1e-6f)&(V>=-1e-6f)&(U+V<=1.000001f)&(D>tmin)&(D<tb); if(metal::any(ok)){ hit=true; if(ANY)return true; h.inst=ci; for(int k=0;k<4;k++)if(ok[k]&&D[k]<tb){tb=D[k];h.tri=T0[c].id[k];h.u=U[k];h.v=V[k];} } continue; }
   device const Inst&I=g_inst[c]; if(I.flags&skipFlags)continue; float im[12]; lerpInv(I,r.time,im); R=prep(xfP(im,r.o),xfV(im,r.d)); device const Mesh&M=g_mesh[I.mesh]; nodes=(device const Node4*)(mem_+M.nodes);T0=(device const Tri4*)(mem_+M.tris);mo=M.tris1!=0;T1=(device const Tri4*)(mem_+M.tris1); ci=c;base=sp;cur=0;go=true; } }
 void hitGeom(const thread Hit&h,float time,thread V3&po,thread V3&no,thread V3&ngo,thread float&a0,thread float&a1,thread device const Inst*&I,thread device const Mat*&mt,thread float*im){ I=&g_inst[h.inst]; device const Mesh&M=g_mesh[I->mesh]; device const u32*ix=(device const u32*)(mem_+M.idx)+3*h.tri; const u32 i0=ix[0],i1=ix[1],i2=ix[2]; float w=1-h.u-h.v; device const float*pos=(device const float*)(mem_+M.pos),*nrm=(device const float*)(mem_+M.nrm),*at=(device const float*)(mem_+M.attr);
  V3 p0=v3(pos+3*i0),p1=v3(pos+3*i1),p2=v3(pos+3*i2); po=p0*w+p1*h.u+p2*h.v; no=v3(nrm+3*i0)*w+v3(nrm+3*i1)*h.u+v3(nrm+3*i2)*h.v; ngo=cross(p1-p0,p2-p0); if(M.pos1){ device const float*q=(device const float*)(mem_+M.pos1); po=mix(po,v3(q+3*i0)*w+v3(q+3*i1)*h.u+v3(q+3*i2)*h.v,time); if(M.nrm1){ q=(device const float*)(mem_+M.nrm1); no=mix(no,v3(q+3*i0)*w+v3(q+3*i1)*h.u+v3(q+3*i2)*h.v,time);} }
  no=norm(no); ngo=norm(ngo); a0=at[2*i0]*w+at[2*i1]*h.u+at[2*i2]*h.v; a1=at[2*i0+1]*w+at[2*i1+1]*h.u+at[2*i2+1]*h.v; mt=&g_mat[I->mat+((device const u16*)(mem_+M.mat))[h.tri]]; lerpInv(*I,time,im); }
