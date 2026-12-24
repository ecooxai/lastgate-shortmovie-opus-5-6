import R from './ed.mjs'; import fs from 'fs';
const s=fs.readFileSync('core/render.h','utf8').split('\n');
const i0=s.findIndex(l=>l.startsWith('  int od[24];')),i1=s.findIndex(l=>l.startsWith('  float ww[24]')),i2=s.findIndex(l=>l.startsWith('  float budget=steps'));
if(i0<0||i1!==i0+3||i2!==i1+1)throw 'layout '+[i0,i1,i2];
s[i0]="  // cut the ray wherever a volume begins or ends, so that a ray just inside a neighbour's box is sampled like the ray just outside it: merged stretches showed the box edge as a straight line\n  float bp[48];int nb=0; for(int i=0;i<na;i++)for(int q=0;q<2;q++){ float x=q?A1[i]:A0[i]; int j=nb++; while(j>0&&bp[j-1]>x){bp[j]=bp[j-1];j--;} bp[j]=x; }\n  float M0[48],M1[48],ww[48],wsum=0;int nm=0; for(int i=0;i+1<nb;i++){ float a=bp[i],b=bp[i+1]; if(b-a<1e-4f)continue; float m=(a+b)*.5f,sg=0; for(int j=0;j<na;j++)if(A0[j]<m&&A1[j]>m)sg=fmax_(sg,g_vol[act[j]].sigma); if(sg<=0)continue; float x=sg*(b-a); M0[nm]=a;M1[nm]=b; ww[nm]=x/(1+x*.06f)+(b-a)*1e-4f; wsum+=ww[nm]; nm++; } if(!nm)return; (void)lo;(void)hi;";
s.splice(i1,1); s[i1]="  float budget=steps*fmin_(2.f,1.f+.12f*(na-1)); int ns[48]; for(int i=0;i<nm;i++){ int q=(int)(budget*ww[i]/wsum+r.next()); ns[i]=q<1?1:q; }";
fs.writeFileSync('core/render.h',s.join('\n'));
R('core/render.h',[['if(sh>.01f&&(k&1)==0){','if(sh>.01f&&r.next()<.5f){']]);
