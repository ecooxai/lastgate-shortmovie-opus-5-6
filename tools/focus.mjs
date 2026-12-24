// focus.mjs from to : flags cameras whose focus distance collapses or whose lens sits inside the hero or machine
const m=await import('../js/shots.mjs');const {at,remap}=await import('../js/edit.mjs');
const S=m.makeShots(Array.from({length:18},(_,i)=>({u:i/18,home:[.3+i*.05,.02]})));const [a,b]=process.argv.slice(2).map(Number);const mn={};
for(let t=a+.02;t<b;t+=.1){const e=at(t),s=S.find(q=>q.name===e.name);if(!s.ready){s.init(s);s.ready=1;}const c=s.f(s,remap(e,t)).cam;const d=Math.hypot(...c.at.map((v,i)=>v-c.p[i]));if(c.aper>0&&c.focus<.45||c.fov<.03||c.fov>1.4)(mn[e.name]??=[]).push(t.toFixed(1)+':'+c.focus.toFixed(2)+'/'+d.toFixed(1));}
console.log(Object.keys(mn).length?mn:'focus ok',a,b);
