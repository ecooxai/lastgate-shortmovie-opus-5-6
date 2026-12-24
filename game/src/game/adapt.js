// Keeps play smooth on slower machines: when frames stay long the picture gets fewer pixels, and later tries again.
// A display that simply refreshes slowly (50 Hz, 30 Hz battery mode) is recognised: fewer pixels do not help there, so the picture goes back to full.
const N=50,SLOW=19.5,FAST=17.6,MIN=.55;
export class Adapt{ constructor(){this.reset();}
 reset(){this.k=1;this.s=this.n=this.ok=0;this.hold=12;this.up=false;this.before=0;this.cap=0;this.steps=0;}
 // dt in seconds; returns the new scale when it changed, else 0
 step(dt){ if(dt>.09)return 0; this.s+=dt;if(++this.n<N)return 0; const ms=this.s/this.n*1000;this.s=this.n=0;
  if(this.cap){ if(ms>this.cap*1.12){this.cap=0;}else return 0; }
  if(ms>SLOW){ if(this.steps===0)this.before=ms; else if(this.steps>=2&&ms>this.before*.94){this.cap=ms;this.steps=0;if(this.k<1){this.k=1;return 1;}return 0;}
   if(this.k<=MIN)return 0; this.steps++;this.k=Math.max(MIN,this.k*(ms>28?.8:.9));this.ok=0;if(this.up)this.hold*=2;this.up=false;return this.k; }
  this.steps=0; if(ms<FAST&&this.k<1&&++this.ok>this.hold){this.k=Math.min(1,this.k/.92);this.up=true;this.ok=0;return this.k;} return 0; } }
