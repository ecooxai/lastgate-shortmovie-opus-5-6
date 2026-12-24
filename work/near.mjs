const m=await import('../js/shots.mjs');const {at,remap}=await import('../js/edit.mjs');
const S=m.makeShots(Array.from({length:18},(_,i)=>({u:i/18,home:[.3+i*.05,.02]})));const t=+process.argv[2];const e=at(t),s=S.find(q=>q.name===e.name);s.init(s);const o=s.f(s,remap(e,t));
console.log(o.cam.p,o.cam.at);const c={};for(const q of o.ex){const k=q.mesh;const sc=Math.hypot(q.M[0],q.M[4],q.M[8]);const d=Math.hypot(q.M[3]-o.cam.p[0],q.M[7]-o.cam.p[1],q.M[11]-o.cam.p[2]);(c[k]??=[]).push(d.toFixed(1)+'*'+sc.toFixed(2));}
for(const k in c)console.log(k,c[k].sort((a,b)=>a.split('*')[0]-b.split('*')[0]).slice(0,5).join(' '),c[k].length);
