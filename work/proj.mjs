// proj.mjs t part(J)... : where parts of the hero land in the picture (0..1, y down)
const m=await import('../js/shots.mjs');const {at,remap}=await import('../js/edit.mjs');const {heroInst}=await import('../js/herorig.mjs');const {org,sub,norm,cross,dot,len}=await import('../js/m.mjs');
const S=m.makeShots(Array.from({length:18},(_,i)=>({u:i/18,home:[.3+i*.05,.02]})));const [ts,...ps]=process.argv.slice(2);
for(const t of ts.split(',').map(Number)){const e=at(t),s=S.find(q=>q.name===e.name);if(!s.ready){s.init(s);s.ready=1;}const o=s.f(s,remap(e,t)),c=o.cam;const f=norm(sub(c.at,c.p)),r=norm(cross(c.up||[0,1,0],f)),u=cross(f,r);const J=heroInst(o.hero).J;const h=Math.tan(c.fov/2);
console.log(t,e.name,ps.map(p=>{const d=sub(org(J[p]),c.p),z=dot(d,f);return `${p} x${(.5+dot(d,r)/z/h/2/1.778).toFixed(2)} y${(.5-dot(d,u)/z/h/2).toFixed(2)} dist${z.toFixed(2)} @${org(J[p]).map(v=>v.toFixed(2))}`;}).join('  '));}
