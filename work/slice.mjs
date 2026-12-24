import fs from 'fs'; const [,,name,nx,ny,nz,frames,out]=process.argv; const X=+nx,Y=+ny,Z=+nz,N=X*Y*Z,S=3; const fd=fs.openSync(`cache/sim_${name}.bin`),rows=[]; const W=(X*2+Z*2)*S;
for(const f of frames.split(',')){const g=[0,1].map(k=>{const b=Buffer.alloc(N);fs.readSync(fd,b,0,N,(2*f+k)*N);return b;});
 for(let y=Y-1;y>=0;y--){const r=Buffer.alloc(W);let c=0;for(const b of g){const m=v=>Math.min(255,v);for(let i=0;i<X;i++)for(let s=0;s<S;s++)r[c++]=m(b[i+X*(y+Y*(Z>>1))]);for(let i=0;i<Z;i++)for(let s=0;s<S;s++)r[c++]=m(b[(X>>1)+X*(y+Y*i)]);}for(let s=0;s<S;s++)rows.push(r);}}
const p=Buffer.concat(rows); fs.writeFileSync('work/k/s.pgm',Buffer.concat([Buffer.from(`P5 ${W} ${rows.length} 255\n`),p]));
