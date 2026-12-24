import R from './ed.mjs'; import fs from 'fs';
let c=fs.readFileSync('js/city.mjs','utf8').split('\n');let l=c[48];
const sub=(a,b)=>{if(l.split(a).length!==2)throw new Error('miss '+a);l=l.replace(a,b);};
sub("const a=[.8+r()*.4,.35+r()*.5,.6+r()*.4]","const a=[.85+r()*.4,s%3===2?.42+r()*.2:.17+r()*.12,.62+r()*.4]");sub("for(let i=0;i<9;i++)","for(let i=0;i<7;i++)");sub(".52+r()*.38]","(s%3===2?.55:.72)+r()*.34]");sub("a[2],.03)","a[2],.010)");sub("-p[3],.03)","-p[3],.008)");sub("d+=n*.12","d+=n*.045+.030*Math.abs(fbm3(x*9+s,y*9,z*9,3))");sub("if(s<3)","if(s<5)");
c[48]=l;fs.writeFileSync('js/city.mjs',c.join('\n'));
R('js/crowd.mjs',[["box(X,y-1.20,Z+.165,.095,.165,.055,.045)","box(X,y-1.19,Z+.175,.120,.190,.070,.045)"],["return y<Math.min(.80,B.hem)?2:0;","if(B.pack===1&&Z<-.112&&y>.98&&y<1.40&&abs(X)<.135)return 2;return y<Math.min(.80,B.hem)?2:0;"]]);
R('js/shots.mjs',[["ex:[...GATE(0,o),...joy(t),","ex:[...GATE(0,o),...joy(t).filter(q=>q.M[11]>cam.p[2]+8.5),"]]);
