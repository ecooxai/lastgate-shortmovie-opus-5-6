// makes gpu/render.metal out of the C++ core (core/*.h), so the CPU and the GPU renderer stay one and the same program
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; const here=path.dirname(fileURLToPath(import.meta.url)); const rd=f=>fs.readFileSync(here+'/'+f,'utf8'); const core=f=>rd('../core/'+f);
const cut=(s,a,b)=>{const i=s.indexOf(a);if(i<0)throw new Error('missing: '+a);if(b===undefined)return s.slice(i);const j=s.indexOf(b,i+a.length);if(j<0)throw new Error('missing: '+b);return s.slice(i,j);};
const rep=(s,a,b,n=1)=>{const k=s.split(a).length-1;if(k<1||(n&&k!==n))throw new Error(`${k} matches (want ${n||'any'}): ${a}`);return s.split(a).join(b);};
// C++ -> Metal: address spaces for references and pointers, no "static" inside the context struct
const spaces=s=>s.replace(/\bconst (Light|Vol|Mat)&/g,'device const $1&').replace(/(?<!const )\bVol&v=/g,'device const Vol&v=').replace(/\b(const )?(V3|float|u32|Surf|Hit|Rng|LS|Ray|bool|int)&(\w+)/g,(m,c,t,n)=>`${c||''}thread ${t}&${n}`).replace(/\bINL /g,'').replace(/\bstatic (?!const)/g,'');
const math=core('math.h'),mat=core('mat.h'),ren=core('render.h'),post=core('post.h');
let S=rd('prelude.h');
S+=cut(math,'INL float fbm(','// cellular')+cut(math,'static void cell3(').replace(/(float|u32)&/g,'thread $1&');
S+='\n'+rd('scene_gpu.h')+cut(mat,'struct Mat{','static Mat g_mat')+cut(mat,'struct Surf{','INL V3 env(')+cut(ren,'struct Vol{','static Vol g_vol').replace('u8*dens; u8*temp','u32 dens,temp');
S+=`enum{ DIF=0,SPE=3,EMI=6,ALB=9,SAL=12,NRM=15,DEP=18,RGH=19,VOL=20,TRN=23,MPV=24,MNX=26,VRD=28,VRS=29,SKN=30,NCH=31 };\n`;
S+=cut(post,'struct PostP{','static PostP P;').replace('float*nb[4]','u32 nb[4]').replace('float*wk; float*hdr; float*bloom;','u32 wk_,hdr_,bloom_;');
S+=`struct Film{int w,h;device float*ch;};
struct Args{ u32 inst; int nInst; u32 tlas,light; int nLight; u32 mat,mesh,vol; int nVol; u32 env; int ew,eh; float envAvg[3]; u32 film; int W,H; float adapt,boost; int lit,volSteps,spp,frameIx,bounces; int k[4]; int pad[3]; Cam cam; int p1[10]; Glob glob; int p2[GLOBPAD]; PostP post; };
static_assert(sizeof(Cam)==216&&sizeof(Mesh)==80&&sizeof(Inst)==272&&sizeof(Mat)==128&&sizeof(Node4)==128&&sizeof(Tri4)==160,"layout");
static_assert(__builtin_offsetof(Args,cam)==128&&__builtin_offsetof(Args,glob)==384&&__builtin_offsetof(Args,post)==576,"args layout");
`.replace('GLOBPAD','(192-sizeof(Glob))/4');
// constant tables that sit inside functions
let consts=''; const table=(s,name,size)=>{const a=`static const `;const i=s.search(new RegExp(`static const (float|int) ${name}\\[`));if(i<0)throw new Error('table '+name);const j=s.indexOf(';',i);consts+=s.slice(i,j+1).replace('static const','constant')+'\n';return s.slice(0,i)+s.slice(j+1);};
// ---- materials
let M_=cut(mat,'INL V3 blackbody(','// po: object pos')+cut(mat,'static void shadeMat(');
M_=table(M_,'W'); M_=rep(M_,'W[k]','WAVES[k]',0); consts=consts.replace(' W[11]',' WAVES[11]'); M_=rep(M_,'const Inst&I,','const thread InstL&I,');
const bump=cut(M_,'template<class F> INL V3 bump(','static float ripples('); S+=bump; M_=M_.replace(bump,'');
let env=cut(mat,'INL V3 env(','INL V3 blackbody(').replace(/const float\*/g,'device const float*').replace(/,\*(\w)=/g,',*$1=').replace('if(!g_env)return v3(.05f); ','');
// ---- render
let R_=cut(ren,'INL float grid(','INL float volDens(').replace('const u8*g','device const u8*g').replace('const u8*a=','device const u8*a=')+cut(ren,'INL float volDens(','// ---------- path')+cut(ren,'INL V3 clampL(','INL void projPt(')+cut(ren,'INL void projPt(','EXPORT void render_tile').replace('const float*pos,const float*R','constant float*pos,constant float*R');
R_=rep(R_,'grid(v.dens,','grid(mem_+v.dens,'); R_=rep(R_,'grid(v.temp,','grid(mem_+v.temp,');
R_=rep(R_,'struct Out{float*o;float&a,&b,&e;~Out(){if(o){o[0]=b>1e-4f?a/b:-1;o[1]=e;}}} out_{vD,wD,wW,wE};',''); R_=rep(R_,'T*=dT; if(T<.01f){T=0;break;} } }','T*=dT; if(T<.01f){T=0;break;} } if(vD){vD[0]=wW>1e-4f?wD/wW:-1;vD[1]=wE;} }');
R_=R_.replace(/\bfloat\*(vg|vD)=0/g,'thread float*$1=nullptr').replace(/\bfloat\*vg\b(?!=)/g,'thread float*vg');
const J=s=>rep(s,'Inst J=*I; for(int k=0;k<12;k++)J.inv[k]=im[k];','InstL J; J.seed=I->seed; for(int k=0;k<4;k++)J.cus[k]=I->cus[k]; for(int k=0;k<12;k++)J.inv[k]=im[k];');
const IM=s=>s.replace('const Inst*I;const Mat*m;','device const Inst*I;device const Mat*m;').replace('const Inst*I=0;const Mat*m=0;','device const Inst*I=nullptr;device const Mat*m=nullptr;');
R_=IM(J(R_));
let T_=cut(ren,'EXPORT void render_tile(','EXPORT void env_avg('); T_=IM(J(T_));
T_=rep(T_,'EXPORT void render_tile(int tx,int ty,int ts){','void render_px(int x,int y,device float*vs_){'); T_=rep(T_,'const Cam&C=g_cam;',''); T_=rep(T_,'for(int k=0;k<64;k++)vg[k]=1; ','const int nv_=g_nLight<64?g_nLight:64; for(int k=0;k<nv_;k++)vg[k]=vs_[k]; ');
T_=rep(T_,'for(int y=ty;y<ty+ts&&y<H;y++)for(int x=tx;x<tx+ts&&x<W;x++){ int ix','{ int ix'); T_=rep(T_,'for(int k=0;k<64;k++)vg[k]=x==tx?1.f:vg[k]*.8f+.2f;','for(int k=0;k<nv_;k++)vg[k]=(x&15)==0?1.f:vg[k]*.8f+.2f;');
T_=rep(T_,'float*c=F.ch; auto put','for(int q=0;q<nv_;q++)vs_[q]=vg[q]; device float*c=F.ch; auto put');
// ---- wavefront: one bounce of pathFrom as a function of its own, and a render_px that queues the indirect path instead of following it
let B_=cut(R_,'static V3 pathFrom(','return L; }'); B_=rep(B_,'static V3 pathFrom(V3 o,V3 d,float time,int bounces,Rng&r,bool sharp,float cone){','bool pathStep(V3&o,V3&d,float time,int b,int bounces,Rng&r,bool&sharp,float cone,V3&L,V3&th,float&dist){'); B_=rep(B_,'V3 L=v3(0),th=v3(1); float dist=0;',''); B_=rep(B_,'for(int b=0;b<=bounces;b++){','{'); B_=B_.replace(/\bbreak;/g,'return false;'); B_=rep(B_,'o=p+d*1e-3f;continue;','o=p+d*1e-3f;return b<bounces;'); B_+=' return b<bounces; }\n';
let WV=rep(T_,'void render_px(','void render_wf('); WV=rep(WV,'V3 off=p+ng*(1e-3f+tm*1.5e-4f);','V3 off=p+ng*(1e-3f+tm*1.5e-4f); const u32 rid=metal::atomic_fetch_add_explicit(cnt_,1u,metal::memory_order_relaxed); if(rid>=REC_CAP)continue; device Rec&Q=rec_[rid]; Q.D=sD;Q.S=sS;Q.alb=alb;Q.sal=sal;Q.L=v3(0);Q.w=v3(0);Q.kind=0;Q.lim=G.clampI;Q.prev=head;head=rid;');
const push=(o,d,sh,co)=>`Rng r2{hashu(r.s^0x9e3779b9u)}; const u32 qi=metal::atomic_fetch_add_explicit(cnt_+1,1u,metal::memory_order_relaxed); device PathS&W_=q_[qi]; W_.o=${o};W_.d=${d};W_.th=v3(1);W_.time=time;W_.dist=0;W_.cone=${co};W_.rng=r2.s;W_.rec=rid;W_.sharp=${sh};`;
WV=rep(WV,'V3 L=pathFrom(off,norm(nd),time,g_bounces-1,r,s.rough<=SHARP,cone+s.rough*.3f); sS+=clampL(L,s.rough<=SHARP?80:G.clampI)*w;',push('off','norm(nd)','s.rough<=SHARP','cone+s.rough*.3f')+'Q.w=w;Q.kind=1;Q.lim=s.rough<=SHARP?80:G.clampI;');
WV=rep(WV,'V3 L=pathFrom(off,nd,time,g_bounces-1,r,false,.2f); sD+=clampL(L,G.clampI)*s.alb*((1-maxc(fr))/(1-pS));',push('off','nd','0','.2f')+'Q.w=s.alb*((1-maxc(fr))/(1-pS));');
{const i=WV.indexOf('sD=v3(sD.x/alb.x'),j=WV.indexOf('(void)zc; }',i); if(i<0||j<0)throw new Error('tail'); WV=WV.slice(0,i)+WV.slice(j);}
// pixels that earn extra samples are parked with their sums (Boost) and finished together in a second pass
WV=rep(WV,'(int x,int y,device float*vs_){','(int x,int y,device float*vs_,device Boost*B0,bool more){'); WV=rep(WV,'for(int sm=0;sm<spp;sm++){',`int sm0=0; if(more){ device Boost&b=*B0; aV=b.aV;aG=b.aG;aE=b.aE;aA=b.aA;aF=b.aF;aN=b.aN;aT=b.f[0];aZ=b.f[1];aR=b.f[2];aK=b.f[3];aVT=b.f[4];nL=b.f[5];mp[0]=b.f[6];mp[1]=b.f[7];mn[0]=b.f[8];mn[1]=b.f[9];head=b.head;spp=b.spp;ev=b.ev;r.s=b.rng;sm0=g_spp; }
 for(int sm=sm0;sm<spp;sm++){ if(!more&&sm==g_spp){ const u32 bi=metal::atomic_fetch_add_explicit(cnt_+7,1u,metal::memory_order_relaxed); if(bi<BOOST_CAP){ device Boost&b=B0[bi]; b.aV=aV;b.aG=aG;b.aE=aE;b.aA=aA;b.aF=aF;b.aN=aN;b.f[0]=aT;b.f[1]=aZ;b.f[2]=aR;b.f[3]=aK;b.f[4]=aVT;b.f[5]=nL;b.f[6]=mp[0];b.f[7]=mp[1];b.f[8]=mn[0];b.f[9]=mn[1];b.head=head;b.spp=spp;b.ev=ev;b.rng=r.s;b.x=x;b.y=y; for(int q=0;q<nv_;q++)vs_[q]=vg[q]; return; } }`);
WV=rep(WV,'for(int q=0;q<nv_;q++)vs_[q]=vg[q]; device float*c=F.ch;','if(!more)for(int q=0;q<nv_;q++)vs_[q]=vg[q]; device float*c=F.ch;');
WV=rep(WV,'float d2=0,s2=0','u32 head=~0u; float d2=0,s2=0'); WV=rep(WV,'pu2(DIF,aD,ks);pu2(SPE,aS,ks);','head_[ix]=head;'); {const i=WV.indexOf('float md=lum(aD)*ks'); if(i<0)throw new Error('md'); WV=WV.slice(0,i)+'(void)ks; } }\n';}
// ---- post: the row loops become a loop over the one pixel (gx) of this thread
let P_=cut(post,'INL float sampleB(','// stage 0:').replace('const float*a','device const float*a').replace('const float*p','device const float*p')+cut(post,'EXPORT void demod(','EXPORT void despike_back(')+cut(post,'EXPORT void temporal(','static float g_tile[')+cut(post,'EXPORT void blur_dn(','// ---------- additive particles')+cut(post,'EXPORT void bloom_down(','EXPORT int bloom_h(')+cut(post,'EXPORT void bloom_up(','EXPORT void streak(')+cut(post,'INL V3 tonemap(','// edge smoothing on')+cut(post,'EXPORT void aaPass(','EXPORT void aaCopy(')+cut(post,'INL usize lvOff(','// a single non-finite');
P_=P_.replace(/EXPORT /g,''); for(const n of ['rg_','ox','kw','sg','g','tint'])P_=table(P_,n); 
consts=consts.replace('int rg_[','int RG_[').replace(',oy[8]',',OY_[8]').replace('int ox[','int OX_[').replace('float kw[','float KW_[').replace('float sg[','float SG_[').replace('float g[','float GB_[').replace('float tint[','float TINT_[');
P_=P_.replace(/\brg_\[/g,'RG_[').replace(/\box\[k\]/g,'OX_[k]').replace(/\boy\[k\]/g,'OY_[k]').replace(/\bkw\[/g,'KW_[').replace(/\bsg\[(0|q)\]/g,'SG_[$1]').replace(/\bg\[(i|j)\]\*v;|\bg\[j\]/g,m=>'GB_'+m.slice(1)).replace(/tint\[k\]/g,'TINT_[k]');
P_=P_.replace(/for\(int x=0;x<(W|w);x\+\+\)/g,'for(int x=gx;x<$1&&x==gx;x++)').replace(/P\.wk\b/g,'wk').replace(/P\.hdr\b/g,'hdr').replace(/P\.bloom\b/g,'bloom').replace(/const Cam&C=g_cam;/g,'').replace(/g_tile/g,'tile_').replace(/P\.nb\[q\]/g,'nb_(q)').replace(/P\.nb\[q-2\]/g,'nb_(q-2)');
P_=P_.replace(/(?<!thread |device )\b(const )?float\*(?=\w+=)/g,'device float*').replace(/\bconst u8\*/g,'device const u8*').replace(/(?<!const )\bu8\*/g,'device u8*');
S=S.replace(/$/,''); const ctx=[env,spaces(M_),spaces(R_),spaces(T_),spaces(B_),spaces(WV),spaces(P_)].join('\n').replace(/\bstatic (?=\w+ \w+\()/g,'').replace(/\bINL /g,'');
S+='\n#define WK(i) (wk+(usize)(i)*N)\n#define SHARP .22f\n#define STACK 72\n#define G (A_->glob)\n#define P (A_->post)\n#define C (A_->cam)\n#define g_cam (A_->cam)\n'+consts;
S+=`struct Rec{ V3 D,S,alb,sal,L,w; u32 kind; float lim; u32 prev; };
struct PathS{ V3 o,d,th; float time,dist,cone; u32 rng,rec,sharp; };
struct Boost{ V3 aV,aG,aE,aA,aF,aN; float f[10]; u32 head,rng; int spp,ev,x,y; };
#define BOOST_CAP 1000000u
#define REC_CAP 3200000u
struct Ctx{ device metal::atomic_uint*cnt_; device Rec*rec_; device PathS*q_; device u32*head_; constant Args*A_; device uchar*mem_; device const Inst*g_inst; device const Node4*g_tlas; device const Mesh*g_mesh; device const Light*g_light; device const Mat*g_mat; device const Vol*g_vol; device const float*g_env; device float*wk,*hdr,*bloom,*tile_; Film F; int g_nInst,g_nLight,g_nVol,g_ew,g_eh,g_lit,g_volSteps,g_spp,g_frameIx,g_bounces; float g_adapt,g_boost; V3 g_envAvg; int gx;
 device float*nb_(int q){return (device float*)(mem_+P.nb[q]);}
 Ctx(constant Args&a,device uchar*m,device float*t,int x){ A_=&a;mem_=m;tile_=t;gx=x; g_inst=(device const Inst*)(m+a.inst);g_tlas=(device const Node4*)(m+a.tlas);g_mesh=(device const Mesh*)(m+a.mesh);g_light=(device const Light*)(m+a.light);g_mat=(device const Mat*)(m+a.mat);g_vol=(device const Vol*)(m+a.vol);g_env=(device const float*)(m+a.env); wk=(device float*)(m+a.post.wk_);hdr=(device float*)(m+a.post.hdr_);bloom=(device float*)(m+a.post.bloom_); F.w=a.W;F.h=a.H;F.ch=(device float*)(m+a.film); g_nInst=a.nInst;g_nLight=a.nLight;g_nVol=a.nVol;g_ew=a.ew;g_eh=a.eh;g_lit=a.lit;g_volSteps=a.volSteps;g_spp=a.spp;g_frameIx=a.frameIx;g_bounces=a.bounces;g_adapt=a.adapt;g_boost=a.boost;g_envAvg=v3(a.envAvg); }
${rd('trace_gpu.h')}
${ctx}
};
${rd('kernels.h')}`;
S=S.replace(/\bstruct Light\{[^}]*\};/,m=>m).replace(/\buchar\b/g,'unsigned char');
fs.writeFileSync(here+'/render.metal',S);
