import R from './ed.mjs';
R('js/shots3.mjs',[["const duel=(CT,t,F,G,o={})=>{const gap=o.gap??1.95;const k=solve(CT,t,{gap});",
"// the blades bite and stick for a moment, then the motion catches up before the next wind-up\n const stick=(CT,t)=>{for(const c of CT){const u=t-c.t,m=c.big?1.35:1,a=.10*m,b=.30;if(u>0&&u<b)return c.t+(u<a?.12*u:lerp(.12*a,b,(u-a)/(b-a)));}return t;};\n const duel=(CT,t,F,G,o={})=>{const gap=o.gap??1.95;const k=solve(CT,o.hs===0?t:stick(CT,t),{gap});"],
["jolt(Hs,ls,rs,1);jolt(He0,le,re,-1);","jolt(Hs,ls,rs,1);jolt(He0,le,re,-1);if(o.hs!==0){F=mm(F,T(0,0,-.13*rs));G=mm(G,T(0,0,-.13*re));}"]]);
R('js/shots5.mjs',[["duel(C57,t,F57(t),G57(t),{v:2.4})","duel(C57,t,F57(t),G57(t),{v:2.4,hs:0})"],["duel(C57,k,F57(k),G57(k),{v:2.4})","duel(C57,k,F57(k),G57(k),{v:2.4,hs:0})"]]);
