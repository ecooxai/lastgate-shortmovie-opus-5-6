#include <metal_stdlib>
typedef unsigned int u32; typedef unsigned char u8; typedef unsigned short u16; typedef unsigned int usize;
#define INL static inline __attribute__((always_inline))
#define NOINL __attribute__((noinline))
constant float PI=3.14159265358979f, INF=1e30f;
INL float fsqrt(float x){return metal::sqrt(x);} INL float fabs_(float x){return metal::fabs(x);} INL float ffloor(float x){return metal::floor(x);}
INL float fmin_(float a,float b){return a<b?a:b;} INL float fmax_(float a,float b){return a>b?a:b;}
INL float clampf(float x,float a,float b){return x<a?a:(x>b?b:x);} INL float sat(float x){return clampf(x,0,1);}
INL float mixf(float a,float b,float t){return a+(b-a)*t;} INL float sstep(float a,float b,float x){float t=sat((x-a)/(b-a));return t*t*(3-2*t);}
INL float fract(float x){return x-ffloor(x);} INL float sq(float x){return x*x;}
INL float fexp2(float x){return metal::exp2(clampf(x,-126.f,126.f));} INL float fexp(float x){return fexp2(x*1.44269504f);} INL float flog2(float x){return metal::log2(x);} INL float flog(float x){return metal::log(x);}
INL float fpow(float a,float b){return a<=0?0:fexp2(flog2(a)*b);}
INL float fsin(float x){return metal::sin(x);} INL float fcos(float x){return metal::cos(x);}
INL float facos(float x){ x=clampf(x,-1,1); float a=fabs_(x); float r=fsqrt(1-a)*(1.5707288f+a*(-0.2121144f+a*(0.0742610f-0.0187293f*a))); return x<0?PI-r:r;}
INL float fatan2(float y,float x){ float ax=fabs_(x),ay=fabs_(y); float a=fmin_(ax,ay)/(fmax_(ax,ay)+1e-20f),s=a*a; float r=((-0.0464964749f*s+0.15931422f)*s-0.327622764f)*s*a+a; if(ay>ax)r=1.57079637f-r; if(x<0)r=PI-r; return y<0?-r:r;}
struct V3{float x,y,z;};
INL V3 v3(float x,float y,float z){return {x,y,z};} INL V3 v3(float a){return {a,a,a};} INL V3 v3(int a){return {(float)a,(float)a,(float)a};}
#define PER_SPACE(S) INL V3 v3(const S float*p){return {p[0],p[1],p[2]};} \
 INL V3 xfP(const S float*m,V3 p){return{m[0]*p.x+m[1]*p.y+m[2]*p.z+m[3],m[4]*p.x+m[5]*p.y+m[6]*p.z+m[7],m[8]*p.x+m[9]*p.y+m[10]*p.z+m[11]};} \
 INL V3 xfV(const S float*m,V3 p){return{m[0]*p.x+m[1]*p.y+m[2]*p.z,m[4]*p.x+m[5]*p.y+m[6]*p.z,m[8]*p.x+m[9]*p.y+m[10]*p.z};}
PER_SPACE(thread) PER_SPACE(device) PER_SPACE(constant)
INL V3 xfN(const thread float*inv,V3 n){return{inv[0]*n.x+inv[4]*n.y+inv[8]*n.z,inv[1]*n.x+inv[5]*n.y+inv[9]*n.z,inv[2]*n.x+inv[6]*n.y+inv[10]*n.z};}
INL V3 operator+(V3 a,V3 b){return{a.x+b.x,a.y+b.y,a.z+b.z};} INL V3 operator-(V3 a,V3 b){return{a.x-b.x,a.y-b.y,a.z-b.z};} INL V3 operator*(V3 a,V3 b){return{a.x*b.x,a.y*b.y,a.z*b.z};}
INL V3 operator*(V3 a,float s){return{a.x*s,a.y*s,a.z*s};} INL V3 operator*(float s,V3 a){return a*s;} INL V3 operator/(V3 a,float s){return a*(1/s);} INL V3 operator-(V3 a){return{-a.x,-a.y,-a.z};}
INL thread V3& operator+=(thread V3&a,V3 b){a=a+b;return a;} INL thread V3& operator*=(thread V3&a,V3 b){a=a*b;return a;} INL thread V3& operator*=(thread V3&a,float b){a=a*b;return a;}
INL float dot(V3 a,V3 b){return a.x*b.x+a.y*b.y+a.z*b.z;} INL V3 cross(V3 a,V3 b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
INL float len(V3 a){return fsqrt(dot(a,a));} INL V3 norm(V3 a){float l=dot(a,a);return l>1e-24f?a*(1/fsqrt(l)):v3(0,1,0);} INL V3 mix(V3 a,V3 b,float t){return a+(b-a)*t;}
INL V3 vmax(V3 a,V3 b){return{fmax_(a.x,b.x),fmax_(a.y,b.y),fmax_(a.z,b.z)};}
INL float maxc(V3 a){return fmax_(a.x,fmax_(a.y,a.z));} INL float lum(V3 a){return .2126f*a.x+.7152f*a.y+.0722f*a.z;}
INL void onb(V3 n,thread V3&t,thread V3&b){ float s=n.z>=0?1.f:-1.f; float a=-1/(s+n.z), c=n.x*n.y*a; t=v3(1+s*n.x*n.x*a,s*c,-s*n.x); b=v3(c,s+n.y*n.y*a,-n.y);}
INL void invAff(const thread float*m,thread float*o){ float a=m[0],b=m[1],c=m[2],d=m[4],e=m[5],f=m[6],g=m[8],h=m[9],i=m[10]; float A=e*i-f*h,B=-(d*i-f*g),C=d*h-e*g; float D=1/(a*A+b*B+c*C);
 o[0]=A*D;o[1]=-(b*i-c*h)*D;o[2]=(b*f-c*e)*D;o[4]=B*D;o[5]=(a*i-c*g)*D;o[6]=-(a*f-c*d)*D;o[8]=C*D;o[9]=-(a*h-b*g)*D;o[10]=(a*e-b*d)*D;
 o[3]=-(o[0]*m[3]+o[1]*m[7]+o[2]*m[11]);o[7]=-(o[4]*m[3]+o[5]*m[7]+o[6]*m[11]);o[11]=-(o[8]*m[3]+o[9]*m[7]+o[10]*m[11]);}
INL u32 hashu(u32 x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
INL u32 hash3(int x,int y,int z){return hashu((u32)x*73856093u^(u32)y*19349663u^(u32)z*83492791u);}
INL float u01(u32 h){return (float)(h>>8)*(1.f/16777216.f);}
struct Rng{u32 s; float next(){ s=s*747796405u+2891336453u; u32 w=((s>>((s>>28)+4))^s)*277803737u; w=(w>>22)^w; return (float)(w>>8)*(1.f/16777216.f);} };
INL u32 brev(u32 x){return metal::reverse_bits(x);}
INL u32 lkperm(u32 x,u32 s){x+=s;x^=x*0x6c50b47cu;x^=x*0xb82f1e52u;x^=x*0xc7afe638u;x^=x*0x8d22f6e6u;return x;}
INL u32 owen(u32 x,u32 s){return brev(lkperm(brev(x),s));}
INL void sobol2(u32 i,u32 seed,thread float&a,thread float&b){ i=owen(i,seed); u32 r=brev(i); u32 y=0; u32 v=1u<<31; for(u32 k=i;k;k>>=1,v^=v>>1) if(k&1) y^=v; r=brev(lkperm(brev(r),hashu(seed^0x5bd1e995u))); y=brev(lkperm(brev(y),hashu(seed^0x1b873593u))); a=(float)(r>>8)*(1.f/16777216.f); b=(float)(y>>8)*(1.f/16777216.f);}
INL metal::float4 ngrad(metal::uint4 X,metal::uint4 Y,u32 z,metal::float4 dx,metal::float4 dy,float dz){ metal::uint4 h=X^Y^metal::uint4(z*83492791u); h^=h>>15; h*=0x2c1b3c6du; h^=h>>12; h*=0x297a2d39u; h^=h>>15; const float k=1.f/512.f;
 return (metal::float4(h&1023u)*k-1.f)*dx+(metal::float4((h>>10)&1023u)*k-1.f)*dy+(metal::float4((h>>20)&1023u)*k-1.f)*dz; }
static NOINL float noise3(V3 p){ float fx=ffloor(p.x),fy=ffloor(p.y),fz=ffloor(p.z); int ix=(int)fx,iy=(int)fy,iz=(int)fz; float x=p.x-fx,y=p.y-fy,z=p.z-fz;
 metal::uint4 X=metal::uint4(metal::int4(ix,ix+1,ix,ix+1))*73856093u,Y=metal::uint4(metal::int4(iy,iy,iy+1,iy+1))*19349663u; metal::float4 dx(x,x-1,x,x-1),dy(y,y,y-1,y-1);
 metal::float4 a=ngrad(X,Y,(u32)iz,dx,dy,z),b=ngrad(X,Y,(u32)(iz+1),dx,dy,z-1); float u=x*x*x*(x*(x*6-15)+10),v=y*y*y*(y*(y*6-15)+10),w=z*z*z*(z*(z*6-15)+10);
 metal::float4 c=a+(b-a)*w; metal::float2 l=c.xz+(c.yw-c.xz)*u; return (l.x+(l.y-l.x)*v)*1.35f; }
