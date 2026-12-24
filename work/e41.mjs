import R from './ed.mjs';
R('js/shots.mjs',[["dustRing,fireball,fire} from './fx.mjs'","dustRing,impact,fireball,fire} from './fx.mjs'"],
["...dustRing({t:fT,p:[0,.5,0],R:22,sy:.55,sigma:5.5,life:3,seed:19,rate:3.2,alb:[.74,.69,.62]},tt),","...impact({t:fT,p:[0,.2,8],R:15,n:22,seed:19,sigma:.9},tt),...impact({t:26.40,p:[0,.2,15],R:9,n:12,seed:23,sigma:.6},tt),"],
["cape(s,s.H,{wind:t=>[3,0,0],seed:2});s.deb=new Debris({t:s.T0,n:150","cape(s,s.H,{wind:t=>[3,0,0],seed:2,low:.20});s.deb=new Debris({t:s.T0,n:150"]]);
R('js/shots2.mjs',[["{wind:t=>[-3,-3,15],seed:2,pre:1}","{wind:t=>[-3,-3,15],seed:2,pre:1,low:.18}"]]);
R('js/cloth.mjs',[["if(this.o.free)return;/*","if(this.o.low!==undefined)for(let k=NX;k<n;k++){const a=P[3*k]-Cm[3],b=P[3*k+1]-Cm[7],c=P[3*k+2]-Cm[11];const q=Cm[1]*a+Cm[5]*b+Cm[9]*c-.27-(this.o.low-.20);if(q>0){P[3*k]-=Cm[1]*q;P[3*k+1]-=Cm[5]*q;P[3*k+2]-=Cm[9]*q;}}if(this.o.free)return;/*"]]);
R('js/shots3.mjs',[["['39_lock',80.7,83.78,[[80.7,80.7],[83.78,83.61]]],['3a_shards',83.78,84.98,[[83.78,83.64],[83.99,83.86],","['39_lock',80.7,83.55,[[80.7,80.7],[83.55,83.40]]],['3a_shards',83.55,84.98,[[83.55,83.62],[83.99,83.86],"]]);
R('js/edit.mjs',[["['05b_split',9.0,9.85,[[9.0,8.95],[9.85,9.82]]],['05c_face',9.85,10.35,[[9.85,10.0]","['05b_split',9.0,9.92,[[9.0,8.95],[9.92,9.85]]],['05c_face',9.92,10.35,[[9.92,10.05]"]]);
