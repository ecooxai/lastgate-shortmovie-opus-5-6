import fs from 'fs'; let s=fs.readFileSync('core/render.h','utf8').split('\n');
const a=s.findIndex(l=>l.startsWith('  float M0[48],M1[48],ww[48]')),b=s.findIndex(l=>l.startsWith('  float budget=steps'));
if(a<0||b<0)throw 'layout';
s[a]="  float M0[48],M1[48],ww[48],wsum=0;int nm=0; for(int i=0;i+1<nb;i++){ float a=bp[i],b=bp[i+1]; if(b-a<1e-4f)continue; float m=(a+b)*.5f,h=1e9f; for(int j=0;j<na;j++)if(A0[j]<m&&A1[j]>m){ Vol&v=g_vol[act[j]]; h=fmin_(h,fmax_(v.bmax[0]-v.bmin[0],v.bmax[2]-v.bmin[2])); } if(h>1e8f)continue; M0[nm]=a;M1[nm]=b; ww[nm]=(b-a)*steps/h; wsum+=ww[nm]; nm++; } if(!nm)return; (void)lo;(void)hi;";
s[b]="  // every volume keeps its own step length: a small fire behind a cloud must not take samples away from the cloud\n  float cap_=fmin_(1.f,steps*4.f/fmax_(wsum,1e-3f)); int ns[48]; for(int i=0;i<nm;i++){ int q=(int)(ww[i]*cap_+r.next()); ns[i]=q<1?1:q; }";
// remove the old comment that no longer applies
s=s.filter(l=>!l.startsWith('  // share the steps out by how much')&&!l.startsWith('  // lose its samples to a smoke column'));
fs.writeFileSync('core/render.h',s.join('\n'));
