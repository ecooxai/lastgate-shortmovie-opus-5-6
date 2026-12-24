import {workerData} from 'node:worker_threads';
const {mod,memory,ctl,id,stackTop}=workerData; const C=new Int32Array(ctl), A=new Float32Array(ctl);
const inst=new WebAssembly.Instance(mod,{env:{memory}}); const X=inst.exports; X.__stack_pointer.value=stackTop;
let seq=0;
const TS=16;
function exec(k,i){ const a0=C[16],a1=C[17],a2=C[18],a3=C[19]; const rows=C[8]; const y0=i*rows,y1=Math.min(y0+rows,C[9]);
 switch(k){ case 1:{const w=C[10];const nx=Math.ceil(w/TS);X.render_tile((i%nx)*TS,(i/nx|0)*TS,TS);break;}
  case 2:X.build_mesh(C[1000+i],id,a0);break; case 3:X.bake_sky(i);break; case 4:X.demod(y0,y1);break; case 5:X.despike(y0,y1);break; case 6:X.despike_back(y0,y1);break; case 7:X.temporal(y0,y1);break; case 8:X.atrous(a0,a1,a2,y0,y1);break; case 9:X.compose(a0,y0,y1);break; case 10:X.splat(y0,y1);break; case 11:X.bloom_down(a0,y0,y1);break; case 12:X.bloom_up(a0,A[17],y0,y1);break; case 13:X.streak(y0,y1);break; case 14:X.finish(a0,y0,y1);break; case 18:X.clean(y0,y1);break; case 20:X.aaPass(a0>>>0,a1>>>0,y0,y1);break; case 21:X.aaCopy(a0>>>0,a1>>>0,y0,y1);break; case 19:X.cleanfilm(y0,y1);break; case 17:X.sss(a0,a1,a2,y0,y1);break; case 16:X.blur_dn(a0,y0,y1);break; case 15:X.build_tlas(id);break;
  case 22:X.sim_job(a0,a1,i);break; } }
for(;;){ Atomics.wait(C,0,seq); seq=Atomics.load(C,0); const k=C[1]; if(k<0)break; for(;;){const i=Atomics.add(C,2,1); if(i>=C[3])break; exec(k,i);} if(Atomics.add(C,4,1)===C[5]-1)Atomics.notify(C,4); }
