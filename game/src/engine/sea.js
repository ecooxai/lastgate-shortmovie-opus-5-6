// the strait under the bridge: moving waves that carry the sky and break up the sun
import * as THREE from 'three/webgpu';
import {Fn,vec2,vec3,vec4,float,positionWorld,cameraPosition,normalize,length,dot,pow,saturate,mix,smoothstep,max,exp,reflect} from 'three/tsl';
import {nz} from './noise.js'; import {U} from './surface.js'; import {SK} from './sky.js';
export function makeSea(y,x,z){ const g=new THREE.PlaneGeometry(9000,9000,1,1).rotateX(-Math.PI/2).translate(x,y,z); const m=new THREE.MeshBasicNodeMaterial();
 m.colorNode=vec4(Fn(()=>{ const q=positionWorld.xz,V=cameraPosition.sub(positionWorld).toVar(),d=length(V).toVar(); V.divAssign(d); const t=U.time;
  const w=(k,vx,vz,s)=>nz(vec3(q.x.mul(k).add(t.mul(vx)),t.mul(s),q.y.mul(k*.62).add(t.mul(vz)))).yz; // stretched across the wind
  const a=w(.035,.03,.05,.05).toVar(),b=w(.16,-.07,.12,.13).toVar(),c=w(.7,.22,.3,.3),e=w(2.6,-.5,.7,.6);
  const f1=smoothstep(900,120,d),f2=smoothstep(260,30,d),f3=smoothstep(70,8,d);
  const s=a.mul(.12).add(b.mul(.30).mul(f1.mul(.7).add(.3))).add(c.mul(.42).mul(f2)).add(e.mul(.30).mul(f3)).toVar();
  const n=normalize(vec3(s.x,1,s.y)).toVar(); const nv=saturate(dot(n,V)); const F=pow(nv.oneMinus(),5).mul(.9).add(.03).mul(smoothstep(0,.05,nv).mul(.35).add(.65)).toVar();
  const r=reflect(V.negate(),n).toVar(); r.y.assign(max(r.y,.02).add(.03)); const rn=normalize(r).toVar();
  const az=saturate(dot(normalize(vec3(rn.x,.001,rn.z)),SK.glowDir).mul(.5).add(.5)); const hz=mix(SK.zen,SK.hor,exp(rn.y.mul(-4.2))).add(SK.glow.mul(pow(az,5)).mul(exp(rn.y.mul(-6)))).mul(.8); // a smooth sky: clouds in the waves only make blotches
  const deep=mix(vec3(.010,.022,.030),vec3(.030,.052,.056),saturate(a.x.add(b.x).mul(1.4).add(.5))).mul(SK.hor.mul(.5).add(.5));
  // the sun's road: wide and soft far away, sharp sparks near by
  const sd=saturate(dot(rn,SK.sunDir)); const spark=smoothstep(.02,.34,b.x.add(c.y.mul(f2)).add(e.x.mul(f3).mul(.6))); const sun=SK.sunCol.mul(pow(sd,60).mul(.5).add(pow(sd,420).mul(7)).mul(spark.mul(1.2).add(.12))).mul(F.add(.12));
  const foam=smoothstep(.40,.56,b.x.add(c.x.mul(.75)).add(e.y.mul(.3).mul(f3))).mul(f1).mul(.10);
  return deep.add(hz.mul(F)).add(sun.min(vec3(6))).add(SK.hor.mul(foam)); })(),1);
 const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;mesh.renderOrder=9;return mesh; }
