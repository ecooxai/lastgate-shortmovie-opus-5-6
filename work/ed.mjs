// work/ed.mjs: strict text edits. usage: import R from './ed.mjs'; R(file,[[old,new,count?],...])
import fs from 'fs';export default (f,prs)=>{let s=fs.readFileSync(f,'utf8');for(const [a,b,n=1] of prs){const k=s.split(a).length-1;if(k!==n)throw new Error(f+' found '+k+': '+a.slice(0,90));s=s.split(a).join(b);}fs.writeFileSync(f,s);console.log('ok',f,prs.length);};
