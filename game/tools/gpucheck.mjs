import {chromium} from 'playwright-core'; import http from 'node:http';
const s=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end('<canvas id=c></canvas>');}).listen(0);const url='http://localhost:'+s.address().port;
for(const args of [['--enable-unsafe-webgpu','--use-angle=metal'],['--use-angle=metal']]){
const b=await chromium.launch({channel:'chrome',headless:true,args});const p=await b.newPage();await p.goto(url);
console.log(args.join(' '),JSON.stringify(await p.evaluate(async()=>{const a=navigator.gpu&&await navigator.gpu.requestAdapter({powerPreference:'high-performance'});const g=document.createElement('canvas').getContext('webgl2');const e=g?.getExtension('WEBGL_debug_renderer_info');return{gpu:!!navigator.gpu,adapter:a&&{v:a.info?.vendor,ar:a.info?.architecture,d:a.info?.description,fallback:a.info?.isFallbackAdapter,ts:a.features.has('timestamp-query'),f:[...a.features]},gl:g&&g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)}})));await b.close();}
s.close();
