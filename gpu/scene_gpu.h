// structures exactly as they lie in the WebAssembly memory: every pointer there is a 32-bit offset
struct Node4{ metal::packed_float4 b[6]; u32 child[4]; u32 cnt[4]; };
struct Tri4{ metal::packed_float4 v[9]; u32 id[4]; };
struct Mesh{ u32 nodes,tris,tris1,pos,nrm,attr,idx,mat,pos1,nrm1; u32 nv,nt,nNodes,flags; float bmin[3],bmax[3]; };
struct Inst{ float m0[12],m1[12],inv[12],mp[12],mn[12]; int mesh; int mat; u32 flags; u32 seed; float cus[4]; };
struct InstL{ u32 seed; float cus[4]; float inv[12]; };
struct Ray{ V3 o,d; float t; float time; };
struct Hit{ u32 inst,tri; float u,v; };
struct Light{ int type; float p[3],p1[3],r; float e[3]; float range; int inst; float pad[3]; };
struct Cam{ float pos0[3],pos1[3],r0[9],r1[9]; float tanx,tany,aper,focus; float prevPos[3],prevR[9],nextPos[3],nextR[9]; float shutter; float squeeze; };
struct TR{ metal::float3 ip,i,o,d; };
INL float safeInv(float d){return 1.f/(fabs_(d)<1e-12f?(d<0?-1e-12f:1e-12f):d);}
INL TR prep(V3 o,V3 d){ TR R; R.i=metal::float3(safeInv(d.x),safeInv(d.y),safeInv(d.z)); R.o=metal::float3(o.x,o.y,o.z); R.d=metal::float3(d.x,d.y,d.z); R.ip=-R.o*R.i; return R; }
