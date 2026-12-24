const m=await import('../js/shots.mjs');const {heroInst}=await import('../js/herorig.mjs');
const S=m.makeShots(Array.from({length:18},(_,i)=>({u:i/18,home:[.3+i*.05,.02]})));const s=S.find(q=>q.name==='25_tail');s.init(s);
for(const t of[40.6,41,41.5,42.4]){const J=heroInst(s.F(t).H).J,c=J.chest;const A=s.cape.sample(t).pos,n=A.length/3;const f=(k)=>{const d=[A[3*k]-c[3],A[3*k+1]-c[7],A[3*k+2]-c[11]];return d.map(x=>x.toFixed(2)).join(',')};console.log(t,'fwd',[c[2],c[6],c[10]].map(x=>x.toFixed(2)),'mid',f(29*35+17),'hem',f(50*35+17));}
