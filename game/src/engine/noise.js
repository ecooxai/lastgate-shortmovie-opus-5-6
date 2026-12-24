// one small tiling 3D noise texture does the work of the film shader's fbm calls. r: 4-octave fbm, g: single octave, b/a: two more independent fbm fields
import * as THREE from 'three/webgpu'; import {texture3D} from 'three/tsl';
const N=64; let node=null;
export function noiseTexture(){ if(node)return node; 
 const lat=(x,y,z,p,o)=>{x%=p;y%=p;z%=p;let h=Math.imul(x+1,0x9E3779B1)^Math.imul(y+1,0x85EBCA77)^Math.imul(z+1,0xC2B2AE3D)^Math.imul(o+1,0x27D4EB2F);h=Math.imul(h^h>>>15,0x2C1B3C6D);h=Math.imul(h^h>>>12,0x297A2D39);return((h^h>>>15)>>>0)/4294967296;};
 const D=new Uint8Array(N*N*N*4),F=[new Float32Array(N**3),new Float32Array(N**3),new Float32Array(N**3),new Float32Array(N**3)];
 const add=(f,per,amp,o)=>{const k=per/N;const ax=new Float32Array(N),ai=new Int32Array(N);for(let i=0;i<N;i++){const q=i*k,g=Math.floor(q),u=q-g;ai[i]=g;ax[i]=u*u*(3-2*u);}for(let z=0,i=0;z<N;z++)for(let y=0;y<N;y++){const Z=ai[z],Y=ai[y],w=ax[z],v=ax[y];let px=-1,a=0,b=0;for(let x=0;x<N;x++,i++){const X=ai[x];if(X!==px){px=X;const g=q=>{const c0=lat(q,Y,Z,per,o),c1=lat(q,Y+1,Z,per,o),c2=lat(q,Y,Z+1,per,o),c3=lat(q,Y+1,Z+1,per,o);const e=c0+(c1-c0)*v,h=c2+(c3-c2)*v;return e+(h-e)*w;};a=g(X);b=g(X+1);}f[i]+=(a+(b-a)*ax[x]-.5)*amp;}}};
 for(const [c,o] of [[0,0],[2,40],[3,80]]){add(F[c],4,1,o+1);add(F[c],8,.5,o+2);add(F[c],16,.25,o+3);add(F[c],32,.125,o+4);} add(F[1],8,1.8,130);
 for(let i=0;i<N**3;i++)for(let c=0;c<4;c++)D[i*4+c]=Math.max(0,Math.min(255,(F[c][i]*.72+.5)*255));
 const t=new THREE.Data3DTexture(D,N,N,N);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true; node=t; return t; }
// noise with lattice spacing 1 (like the film's noise3/fbm at frequency 1), values about -.5 .. .5
export const nz=p=>texture3D(noiseTexture(),p.mul(.25)).level(0).sub(.5);
