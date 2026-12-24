import R from './ed.mjs';
R('js/pose.mjs',[
["const load=Math.exp(-(((ph*2)%1+1)%1)*7);","const fr=((ph*2)%1+1)%1,load=(1-Math.exp(-fr*34))*Math.exp(-fr*5)*1.25,lag=Math.exp(-fr*4)*Math.sin(fr*13);"],
["8.0-.22*b-load*.18,0]","8.0-.22*b-load*.34,.10*load]"],
["spine:[12+load*3,11*c,-3*s],head:[4-load*2,-6*c,0]","vent:.25+.75*load,spine:[12+load*5,11*c,-3*s],head:[4-load*2+lag*2.5,-6*c,0]"],
["armL:{sh:[-6-15*c,0,17],el:30-6*c,","armL:{paul:[-9*lag,5*lag],sh:[-6-15*c,0,17+2*load],el:30-6*c+5*lag,"],
["armR:{sh:[-6+15*c,0,17],el:34+6*c,","armR:{paul:[-9*lag,5*lag],sh:[-6+15*c,0,17+2*load],el:34+6*c+5*lag,"]]);
R('js/robotrig.mjs',[["const hd=mul3(ch,T(0,4.35,.75)","for(const s of[-1,1])for(let k=0;k<3;k++)put('petal',mul3(ch,T(s*(1.05+k*.55),4.12-k*.16,-.45),RX(-78+58*(p.vent??.25)),S(.52,.62,.8)));\n const hd=mul3(ch,T(0,4.35,.75)"]]);
