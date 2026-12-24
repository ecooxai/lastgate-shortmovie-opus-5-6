// adds crack / knee accents to the finished mix, with a soft limiter: node work/accents.mjs in.wav out.wav
import fs from 'fs';const [,,A,B]=process.argv;const b=fs.readFileSync(A);const o=b.indexOf('data')+8,n=(b.length-o)>>2,SR=48000;const l=new Float32Array(n),r=new Float32Array(n);
for(let i=0;i<n;i++){l[i]=b.readInt16LE(o+4*i)/32768;r[i]=b.readInt16LE(o+4*i+2)/32768;}
let sd=7;const rn=()=>(sd=(sd*1103515245+12345)&0x7fffffff)/0x3fffffff-1;
// stone and metal splitting: a train of clicks through three resonances, then a low thump
function crack(film,g,{thump=.6,f=[900,2100,4300],pan=0,grains=9,len=.32}={}){const s0=Math.round((film+5.4)*SR),N=SR*1.6|0;const st=f.map(()=>[0,0]);const cl=[];for(let k=0;k<grains;k++)cl.push([Math.round((k?Math.abs(rn())**1.6*len:0)*SR),k?.25+.4*Math.abs(rn()):1]);
 for(let i=0;i<N;i++){const t=i/SR;let x=0;for(const[c,a]of cl){const d=i-c;if(d>=0&&d<900)x+=a*rn()*Math.exp(-d/130);}let y=x*.35;f.forEach((fq,q)=>{const R=Math.exp(-Math.PI*fq/14/SR),w=2*Math.PI*fq/SR;const v=x*(1-R)*2.2+2*R*Math.cos(w)*st[q][0]-R*R*st[q][1];st[q][1]=st[q][0];st[q][0]=v;y+=v*.5;});
  const ph=2*Math.PI*(44*t+(70/9)*(1-Math.exp(-9*t)));y=y*.55+thump*Math.sin(ph)*Math.exp(-t*4.2)*Math.min(1,t*300);const j=s0+i;if(j>=n)break;l[j]+=g*y*(1-pan*.4);r[j]+=g*y*(1+pan*.4);}}
crack(26.40,.42,{thump:.9,f:[320,760,1500],pan:-.1});
crack(83.86,.34,{thump:.35,f:[2300,4100,6900],grains:16,len:.4});
crack(150.95,.40,{pan:-.5});crack(151.70,.50,{pan:.4,grains:12});crack(152.45,.62,{thump:.9,grains:16,len:.45});
crack(158.0,.55,{thump:1,f:[240,560,1300],grains:12,pan:-.15});
// look-ahead limiter at -2 dBFS
const T=10**(-3/20),W=240;const pk=new Float32Array(n);for(let i=0;i<n;i++)pk[i]=Math.max(Math.abs(l[i]),Math.abs(r[i]));let g=1,cut=0;const dq=[];let h=0;
for(let i=0;i<n;i++){const e=i+W;if(e<n){while(dq.length>h&&pk[dq[dq.length-1]]<=pk[e])dq.pop();dq.push(e);}while(h<dq.length&&dq[h]<i)h++;if(h>4096){dq.splice(0,h);h=0;}const p=h<dq.length?pk[dq[h]]:0;const want=p>T?T/p:1;g=want<g?g+(want-g)*.035:g+(want-g)*.00012;if(g<.999)cut++;const q=Math.min(g,pk[i]>T?T/pk[i]:1);b.writeInt16LE(Math.round(l[i]*q*32767),o+4*i);b.writeInt16LE(Math.round(r[i]*q*32767),o+4*i+2);}
fs.writeFileSync(B,b);console.log('written',B,'limited',(cut/n*100).toFixed(1)+'%');
