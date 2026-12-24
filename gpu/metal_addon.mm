// Node addon: maps the renderer's WebAssembly memory into Metal without copying and runs compute kernels on it.
#include <node_api.h>
#import <Metal/Metal.h>
#include <string>
#include <map>
#include <vector>
#include <unistd.h>
static id<MTLDevice> dev; static id<MTLCommandQueue> Qu; static id<MTLLibrary> lib; static id<MTLBuffer> mem, priv; static std::map<std::string,id<MTLComputePipelineState>> pipes;
static id<MTLCommandBuffer> cb; static id<MTLComputeCommandEncoder> enc; static std::vector<id<MTLCommandBuffer>> live; static double gpuMs=0;
#define CK(c,m) if(!(c)){ napi_throw_error(e,0,m); return 0; }
static std::string str(napi_env e,napi_value v){ size_t n=0; napi_get_value_string_utf8(e,v,0,0,&n); std::string s(n,0); napi_get_value_string_utf8(e,v,&s[0],n+1,&n); return s; }
static double num(napi_env e,napi_value v){ double d=0; napi_get_value_double(e,v,&d); return d; }
#define ARGS(N) size_t argc=N; napi_value a[N]; napi_get_cb_info(e,i,&argc,a,0,0);
// init(memoryAsBuffer, metallibPath, privateBytes) -> device name
static napi_value Init(napi_env e,napi_callback_info i){ @autoreleasepool{ ARGS(3) void*p; size_t n; CK(napi_get_buffer_info(e,a[0],&p,&n)==napi_ok,"memory is not a buffer");
  dev=MTLCreateSystemDefaultDevice(); if(!dev)dev=MTLCopyAllDevices().firstObject; CK(dev,"no Metal device"); Qu=[dev newCommandQueue]; NSError*er=nil;
  lib=[dev newLibraryWithURL:[NSURL fileURLWithPath:@(str(e,a[1]).c_str())] error:&er]; CK(lib,er.localizedDescription.UTF8String);
  CK(((size_t)p%getpagesize())==0,"memory is not page aligned"); mem=[dev newBufferWithBytesNoCopy:p length:n&~(size_t)(getpagesize()-1) options:MTLResourceStorageModeShared deallocator:nil]; CK(mem,"Metal refused to map the memory");
  size_t pn=num(e,a[2]); priv=[dev newBufferWithLength:pn?pn:16 options:MTLResourceStorageModePrivate]; CK(priv,"private buffer");
  napi_value r; napi_create_string_utf8(e,dev.name.UTF8String,NAPI_AUTO_LENGTH,&r); return r; } }
static id<MTLComputePipelineState> pipe(napi_env e,const std::string&n){ auto it=pipes.find(n); if(it!=pipes.end())return it->second; id<MTLFunction> f=[lib newFunctionWithName:@(n.c_str())]; if(!f){napi_throw_error(e,0,("no kernel "+n).c_str());return nil;} NSError*er=nil; auto p=[dev newComputePipelineStateWithFunction:f error:&er]; if(!p){napi_throw_error(e,0,er.localizedDescription.UTF8String);return nil;} return pipes[n]=p; }
static void flush(){ if(enc){[enc endEncoding];enc=nil;} if(cb){[cb commit];live.push_back(cb);cb=nil;} }
// run(kernel, argsBuffer, gx, gy, gz, tx, ty) : queue one dispatch after everything queued before it
static napi_value Run(napi_env e,napi_callback_info i){ @autoreleasepool{ ARGS(8) auto p=pipe(e,str(e,a[0])); if(!p)return 0; void*q; size_t n; napi_get_buffer_info(e,a[1],&q,&n);
  if(!cb)cb=[Qu commandBuffer]; if(!enc){enc=[cb computeCommandEncoder];[enc setBuffer:mem offset:0 atIndex:0];[enc setBuffer:priv offset:0 atIndex:2];} [enc setComputePipelineState:p]; [enc setBytes:q length:n atIndex:1];
  MTLSize g=MTLSizeMake(num(e,a[2]),num(e,a[3]),num(e,a[4])); size_t tx=num(e,a[5]),ty=num(e,a[6]); size_t mx=p.maxTotalThreadsPerThreadgroup; while(tx*ty>mx){ if(ty>1)ty/=2; else tx/=2; } if(argc>7&&num(e,a[7])>0)[enc dispatchThreadgroupsWithIndirectBuffer:mem indirectBufferOffset:(NSUInteger)num(e,a[7]) threadsPerThreadgroup:MTLSizeMake(64,1,1)]; else [enc dispatchThreads:g threadsPerThreadgroup:MTLSizeMake(tx,ty,1)]; return 0; } }
static napi_value Commit(napi_env e,napi_callback_info i){ @autoreleasepool{ flush(); return 0; } }
// wait() -> ms the GPU was busy
static napi_value Wait(napi_env e,napi_callback_info i){ @autoreleasepool{ flush(); double ms=0; std::string er; for(auto c:live){[c waitUntilCompleted]; if(c.error&&er.empty())er=c.error.localizedDescription.UTF8String; ms+=(c.GPUEndTime-c.GPUStartTime)*1e3;} live.clear(); CK(er.empty(),er.c_str()); napi_value r; napi_create_double(e,ms,&r); return r; } }
// load(path): swap the shader library (used by bench.mjs)
static napi_value Load(napi_env e,napi_callback_info i){ @autoreleasepool{ ARGS(1) flush(); NSError*er=nil; lib=[dev newLibraryWithURL:[NSURL fileURLWithPath:@(str(e,a[0]).c_str())] error:&er]; CK(lib,er.localizedDescription.UTF8String); pipes.clear(); return 0; } }
static napi_value Info(napi_env e,napi_callback_info i){ ARGS(1) auto p=pipe(e,str(e,a[0])); if(!p)return 0; char b[99]; snprintf(b,99,"max threads %lu, width %lu",(unsigned long)p.maxTotalThreadsPerThreadgroup,(unsigned long)p.threadExecutionWidth); napi_value r; napi_create_string_utf8(e,b,NAPI_AUTO_LENGTH,&r); return r; }
static napi_value Mod(napi_env e,napi_value x){ napi_value f;
#define FN(n,c) napi_create_function(e,n,NAPI_AUTO_LENGTH,c,0,&f);napi_set_named_property(e,x,n,f);
 FN("init",Init) FN("run",Run) FN("commit",Commit) FN("wait",Wait) FN("info",Info) FN("load",Load) return x; }
NAPI_MODULE(metal_addon,Mod)
