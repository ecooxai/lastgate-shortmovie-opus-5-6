import R from './ed.mjs';
R('js/cloth.mjs',[["P[3*k]=x+vx*damp+(nx*pr+wx*.35)*dt2;P[3*k+1]=y+vy*damp+(-9.8+ny*pr+wy*.35)*dt2;P[3*k+2]=z+vz*damp+(nz*pr+wz*.35)*dt2;","const dq=this.o.rel?1-damp:0;P[3*k]=x+vx*damp+VC[0]*dq+(nx*pr+wx*.35)*dt2;P[3*k+1]=y+vy*damp+VC[1]*dq+(-9.8+ny*pr+wy*.35)*dt2;P[3*k+2]=z+vz*damp+VC[2]*dq+(nz*pr+wz*.35)*dt2;"]]);
R('js/shots4.mjs',[["[[-3.7,.35,Z4-18,28,-24,8,1.0],[-5.4,.7,Z4-17,-35,14,-30,1.25],[-4.6,.1,Z4-20,70,-8,16,.8]]","[[5.0,.35,Z4-8,28,-24,8,1.0],[7.6,.7,Z4-6.5,-35,14,-30,1.3],[5.9,.1,Z4-9.5,70,-8,16,.7]]"]]);
