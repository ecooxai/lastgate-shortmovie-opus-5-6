// the order the film is played in: [first film time, end, part]. The ranges above 200 are shots that run longer than their old slot.
// node tools/playlist.mjs FPS DIR  -> ffmpeg concat lines;  node tools/playlist.mjs ranges -> "part from to" to render
const S=[[200,203,4],[208,210.4,1],[0,25.75,1],[212,214.41,1],[216,217.6,1],[28.86,83.55,0],[220,221.88,3],[84.98,90,0],[90.9,95,0],[231.5,234.6,4],[95.4,97.35,0],[97.8,121.3,0],[122.2,141,0],[236,238.25,5],[141,172.8,0],[224,228.5,6],[176.4,180,0]];
const [,,F,D]=process.argv;
if(F==='ranges'){for(const[a,b,p]of S){if(p){console.log(p,a,b);continue;}for(let x=a;x<b-1e-6;){const q=Math.floor(x/30+1e-9)+1,e=Math.min(b,q*30);console.log(q,x,e);x=e;}}}
else{const f=+F;let d=0;const tot=S.reduce((s,q)=>s+q[1]-q[0],0),N=Math.round(tot*f);let j=0,i0=0;for(let i=0;i<N;i++){const T=i/f;while(j<S.length-1&&T>=d+S[j][1]-S[j][0]-1e-6){d+=S[j][1]-S[j][0];j++;i0=i;}
  const[a,b]=S[j];const lo=Math.ceil(a*f-1e-4),hi=Math.ceil(b*f-1e-4)-1;let k=lo+i-i0;if(k>hi){if(j<S.length-1){d+=b-a;j++;i0=i;k=Math.ceil(S[j][0]*f-1e-4);}else k=hi;}console.log(`file '${D}/f_${String(k).padStart(5,'0')}.jpg'`);}}
