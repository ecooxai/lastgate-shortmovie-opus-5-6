#pragma once
#include <wasm_simd128.h>
typedef unsigned int u32; typedef unsigned char u8; typedef unsigned short u16; typedef unsigned long long u64; typedef unsigned long usize;
#define INL static inline __attribute__((always_inline))
#define NOINL __attribute__((noinline))
#define EXPORT extern "C" __attribute__((visibility("default")))
static const float PI=3.14159265358979f, INF=1e30f;
extern "C" __attribute__((no_builtin("memset"))) void* memset(void*d,int c,usize n){ u8*p=(u8*)d; for(usize i=0;i<n;i++)p[i]=(u8)c; return d; }
extern "C" __attribute__((no_builtin("memcpy"))) void* memcpy(void*d,const void*s,usize n){ u8*p=(u8*)d; const u8*q=(const u8*)s; for(usize i=0;i<n;i++)p[i]=q[i]; return d; }
INL float fsqrt(float x){return __builtin_sqrtf(x);} INL float fabs_(float x){return __builtin_fabsf(x);} INL float ffloor(float x){return __builtin_floorf(x);}
INL float fmin_(float a,float b){return a<b?a:b;} INL float fmax_(float a,float b){return a>b?a:b;}
INL float clampf(float x,float a,float b){return x<a?a:(x>b?b:x);} INL float sat(float x){return clampf(x,0,1);}
INL float mixf(float a,float b,float t){return a+(b-a)*t;} INL float sstep(float a,float b,float x){float t=sat((x-a)/(b-a));return t*t*(3-2*t);}
INL float fract(float x){return x-ffloor(x);} INL float sq(float x){return x*x;}
INL u32 f2u(float f){u32 u;__builtin_memcpy(&u,&f,4);return u;} INL float u2f(u32 u){float f;__builtin_memcpy(&f,&u,4);return f;}
INL float fexp2(float x){ x=clampf(x,-126.f,126.f); float fi=ffloor(x); float f=x-fi; float p=1.f+f*(0.69314718f+f*(0.24022651f+f*(0.05550411f+f*(0.00961813f+f*0.00133336f)))); return p*u2f((u32)((int)fi+127)<<23);}
INL float fexp(float x){return fexp2(x*1.44269504f);}
INL float flog2(float x){ u32 u=f2u(x); int e=(int)(u>>23)-127; float m=u2f((u&0x7fffff)|0x3f800000); if(m>1.41421356f){m*=.5f;e++;} float t=(m-1)/(m+1),t2=t*t; return (float)e+2.88539008f*t*(1+t2*(0.33333333f+t2*(0.2f+t2*0.142857f)));}
INL float flog(float x){return flog2(x)*0.69314718f;}
INL float fpow(float a,float b){return a<=0?0:fexp2(flog2(a)*b);}
INL float fsin(float x){ x*=0.15915494f; x-=ffloor(x+0.5f);  if(x>.25f)x=.5f-x; else if(x<-.25f)x=-.5f-x; float t=x*6.2831853f,t2=t*t; return t*(1+t2*(-0.16666667f+t2*(0.0083333310f+t2*(-0.00019840874f+t2*2.7525562e-6f))));}
INL float fcos(float x){return fsin(x+1.57079633f);}
INL float facos(float x){ x=clampf(x,-1,1); float a=fabs_(x); float r=fsqrt(1-a)*(1.5707288f+a*(-0.2121144f+a*(0.0742610f-0.0187293f*a))); return x<0?PI-r:r;}
INL float fatan2(float y,float x){ float ax=fabs_(x),ay=fabs_(y); float a=fmin_(ax,ay)/(fmax_(ax,ay)+1e-20f),s=a*a; float r=((-0.0464964749f*s+0.15931422f)*s-0.327622764f)*s*a+a; if(ay>ax)r=1.57079637f-r; if(x<0)r=PI-r; return y<0?-r:r;}
struct V3{float x,y,z;};
INL V3 v3(float x,float y,float z){return {x,y,z};} INL V3 v3(float a){return {a,a,a};} INL V3 v3(int a){return {(float)a,(float)a,(float)a};} INL V3 v3(float*p){return {p[0],p[1],p[2]};} INL V3 v3(const float*p){return {p[0],p[1],p[2]};}
INL V3 operator+(V3 a,V3 b){return{a.x+b.x,a.y+b.y,a.z+b.z};} INL V3 operator-(V3 a,V3 b){return{a.x-b.x,a.y-b.y,a.z-b.z};} INL V3 operator*(V3 a,V3 b){return{a.x*b.x,a.y*b.y,a.z*b.z};}
INL V3 operator*(V3 a,float s){return{a.x*s,a.y*s,a.z*s};} INL V3 operator*(float s,V3 a){return a*s;} INL V3 operator/(V3 a,float s){return a*(1/s);} INL V3 operator-(V3 a){return{-a.x,-a.y,-a.z};}
INL V3& operator+=(V3&a,V3 b){a=a+b;return a;} INL V3& operator*=(V3&a,V3 b){a=a*b;return a;} INL V3& operator*=(V3&a,float b){a=a*b;return a;}
INL float dot(V3 a,V3 b){return a.x*b.x+a.y*b.y+a.z*b.z;} INL V3 cross(V3 a,V3 b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
INL float len(V3 a){return fsqrt(dot(a,a));} INL V3 norm(V3 a){float l=dot(a,a);return l>1e-24f?a*(1/fsqrt(l)):v3(0,1,0);} INL V3 mix(V3 a,V3 b,float t){return a+(b-a)*t;}
INL V3 vmin(V3 a,V3 b){return{fmin_(a.x,b.x),fmin_(a.y,b.y),fmin_(a.z,b.z)};} INL V3 vmax(V3 a,V3 b){return{fmax_(a.x,b.x),fmax_(a.y,b.y),fmax_(a.z,b.z)};}
INL float maxc(V3 a){return fmax_(a.x,fmax_(a.y,a.z));} INL float lum(V3 a){return .2126f*a.x+.7152f*a.y+.0722f*a.z;} INL V3 vexp(V3 a){return{fexp(a.x),fexp(a.y),fexp(a.z)};} INL V3 vabs(V3 a){return{fabs_(a.x),fabs_(a.y),fabs_(a.z)};}
INL void onb(V3 n,V3&t,V3&b){ float s=n.z>=0?1.f:-1.f; float a=-1/(s+n.z), c=n.x*n.y*a; t=v3(1+s*n.x*n.x*a,s*c,-s*n.x); b=v3(c,s+n.y*n.y*a,-n.y);}
// 3x4 row-major affine
INL V3 xfP(const float*m,V3 p){return{m[0]*p.x+m[1]*p.y+m[2]*p.z+m[3],m[4]*p.x+m[5]*p.y+m[6]*p.z+m[7],m[8]*p.x+m[9]*p.y+m[10]*p.z+m[11]};}
INL V3 xfV(const float*m,V3 p){return{m[0]*p.x+m[1]*p.y+m[2]*p.z,m[4]*p.x+m[5]*p.y+m[6]*p.z,m[8]*p.x+m[9]*p.y+m[10]*p.z};}
INL V3 xfN(const float*inv,V3 n){return{inv[0]*n.x+inv[4]*n.y+inv[8]*n.z,inv[1]*n.x+inv[5]*n.y+inv[9]*n.z,inv[2]*n.x+inv[6]*n.y+inv[10]*n.z};}
INL void invAff(const float*m,float*o){ float a=m[0],b=m[1],c=m[2],d=m[4],e=m[5],f=m[6],g=m[8],h=m[9],i=m[10]; float A=e*i-f*h,B=-(d*i-f*g),C=d*h-e*g; float D=1/(a*A+b*B+c*C);
 o[0]=A*D;o[1]=-(b*i-c*h)*D;o[2]=(b*f-c*e)*D;o[4]=B*D;o[5]=(a*i-c*g)*D;o[6]=-(a*f-c*d)*D;o[8]=C*D;o[9]=-(a*h-b*g)*D;o[10]=(a*e-b*d)*D;
 o[3]=-(o[0]*m[3]+o[1]*m[7]+o[2]*m[11]);o[7]=-(o[4]*m[3]+o[5]*m[7]+o[6]*m[11]);o[11]=-(o[8]*m[3]+o[9]*m[7]+o[10]*m[11]);}
// rng
INL u32 hashu(u32 x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
INL u32 hash3(int x,int y,int z){return hashu((u32)x*73856093u^(u32)y*19349663u^(u32)z*83492791u);}
INL float u01(u32 h){return (float)(h>>8)*(1.f/16777216.f);}
struct Rng{u32 s; float next(){ s=s*747796405u+2891336453u; u32 w=((s>>((s>>28)+4))^s)*277803737u; w=(w>>22)^w; return (float)(w>>8)*(1.f/16777216.f);} };
INL u32 brev(u32 x){x=(x<<16)|(x>>16);x=((x&0x00ff00ff)<<8)|((x&0xff00ff00)>>8);x=((x&0x0f0f0f0f)<<4)|((x&0xf0f0f0f0)>>4);x=((x&0x33333333)<<2)|((x&0xcccccccc)>>2);x=((x&0x55555555)<<1)|((x&0xaaaaaaaa)>>1);return x;}
INL u32 lkperm(u32 x,u32 s){x+=s;x^=x*0x6c50b47cu;x^=x*0xb82f1e52u;x^=x*0xc7afe638u;x^=x*0x8d22f6e6u;return x;}
INL u32 owen(u32 x,u32 s){return brev(lkperm(brev(x),s));}
INL void sobol2(u32 i,u32 seed,float&a,float&b){ i=owen(i,seed); u32 r=brev(i); u32 y=0; u32 v=1u<<31; for(u32 k=i;k;k>>=1,v^=v>>1) if(k&1) y^=v; r=brev(lkperm(brev(r),hashu(seed^0x5bd1e995u))); y=brev(lkperm(brev(y),hashu(seed^0x1b873593u))); a=(float)(r>>8)*(1.f/16777216.f); b=(float)(y>>8)*(1.f/16777216.f);}
// value-gradient noise, 4 lanes at once: corners (x0..x1,y0..y1) for z0 and z1
INL v128_t hash4(v128_t x,v128_t y,v128_t z){ v128_t h=wasm_v128_xor(wasm_v128_xor(wasm_i32x4_mul(x,wasm_i32x4_const_splat(73856093)),wasm_i32x4_mul(y,wasm_i32x4_const_splat(19349663))),wasm_i32x4_mul(z,wasm_i32x4_const_splat(83492791)));
 h=wasm_v128_xor(h,wasm_u32x4_shr(h,15)); h=wasm_i32x4_mul(h,wasm_i32x4_const_splat(0x2c1b3c6d)); h=wasm_v128_xor(h,wasm_u32x4_shr(h,12)); h=wasm_i32x4_mul(h,wasm_i32x4_const_splat(0x297a2d39)); return wasm_v128_xor(h,wasm_u32x4_shr(h,15)); }
INL v128_t gdot(v128_t h,v128_t x,v128_t y,v128_t z){ const v128_t k=wasm_f32x4_const_splat(1.f/512.f), o=wasm_f32x4_const_splat(1.f); const v128_t m=wasm_i32x4_const_splat(1023);
 v128_t gx=wasm_f32x4_sub(wasm_f32x4_mul(wasm_f32x4_convert_i32x4(wasm_v128_and(h,m)),k),o), gy=wasm_f32x4_sub(wasm_f32x4_mul(wasm_f32x4_convert_i32x4(wasm_v128_and(wasm_u32x4_shr(h,10),m)),k),o), gz=wasm_f32x4_sub(wasm_f32x4_mul(wasm_f32x4_convert_i32x4(wasm_v128_and(wasm_u32x4_shr(h,20),m)),k),o);
 return wasm_f32x4_add(wasm_f32x4_add(wasm_f32x4_mul(gx,x),wasm_f32x4_mul(gy,y)),wasm_f32x4_mul(gz,z)); }
static float noise3(V3 p){ float fx=ffloor(p.x),fy=ffloor(p.y),fz=ffloor(p.z); int ix=(int)fx,iy=(int)fy,iz=(int)fz; float x=p.x-fx,y=p.y-fy,z=p.z-fz;
 v128_t X=wasm_i32x4_make(ix,ix+1,ix,ix+1),Y=wasm_i32x4_make(iy,iy,iy+1,iy+1); v128_t dx=wasm_f32x4_make(x,x-1,x,x-1),dy=wasm_f32x4_make(y,y,y-1,y-1);
 v128_t a=gdot(hash4(X,Y,wasm_i32x4_splat(iz)),dx,dy,wasm_f32x4_splat(z)), b=gdot(hash4(X,Y,wasm_i32x4_splat(iz+1)),dx,dy,wasm_f32x4_splat(z-1));
 float u=x*x*x*(x*(x*6-15)+10),v=y*y*y*(y*(y*6-15)+10),w=z*z*z*(z*(z*6-15)+10);
 v128_t c=wasm_f32x4_add(a,wasm_f32x4_mul(wasm_f32x4_sub(b,a),wasm_f32x4_splat(w)));
 float c0=wasm_f32x4_extract_lane(c,0),c1=wasm_f32x4_extract_lane(c,1),c2=wasm_f32x4_extract_lane(c,2),c3=wasm_f32x4_extract_lane(c,3);
 float l0=c0+(c1-c0)*u,l1=c2+(c3-c2)*u; return (l0+(l1-l0)*v)*1.35f; }
// fbm with octave fade by footprint fw (same units as p)
INL float fbm(V3 p,int oct,float fw=0,float gain=.5f){ float a=.5f,s=0; for(int i=0;i<oct;i++){ float f=1-sstep(.25f,.7f,fw); if(f<=0)break; s+=a*f*noise3(p); p=v3(p.x*2.03f+17.1f,p.y*2.03f-9.7f,p.z*2.03f+31.3f); fw*=2.03f; a*=gain;} return s*1.6f; }
INL float ridged(V3 p,int oct,float fw=0){ float a=.5f,s=0; for(int i=0;i<oct;i++){ float f=1-sstep(.25f,.7f,fw); if(f<=0){s+=a*.7f;break;} s+=a*mixf(.7f,1-fabs_(noise3(p))*2,f); p=v3(p.x*2.07f+7.1f,p.y*2.07f+19.7f,p.z*2.07f-3.3f); fw*=2.07f; a*=.5f;} return s; }
// cellular: returns F1,F2 and cell hash
static void cell3(V3 p,float&f1,float&f2,u32&id){ int ix=(int)ffloor(p.x),iy=(int)ffloor(p.y),iz=(int)ffloor(p.z); f1=f2=9;id=0; for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ u32 h=hash3(ix+i,iy+j,iz+k); V3 q=v3(ix+i+u01(h),iy+j+u01(hashu(h+1)),iz+k+u01(hashu(h+2)))-p; float d=dot(q,q); if(d<f1){f2=f1;f1=d;id=h;}else if(d<f2)f2=d; } f1=fsqrt(f1);f2=fsqrt(f2);}
static void cell2(float x,float y,float&f1,float&f2,u32&id){ int ix=(int)ffloor(x),iy=(int)ffloor(y); f1=f2=9;id=0; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ u32 h=hash3(ix+i,iy+j,77); float qx=ix+i+u01(h)-x,qy=iy+j+u01(hashu(h+1))-y; float d=qx*qx+qy*qy; if(d<f1){f2=f1;f1=d;id=h;}else if(d<f2)f2=d; } f1=fsqrt(f1);f2=fsqrt(f2);}
