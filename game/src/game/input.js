// keyboard, mouse and gamepad turned into one small command object
import {hyp} from './math.js';
const BTN={light:['Mouse0','KeyJ'],heavy:['Mouse2','KeyK'],dodge:['ShiftLeft','ShiftRight','KeyL'],parry:['KeyF','KeyQ'],jump:['Space'],leap:['KeyE'],storm:['KeyR'],throw:['KeyG','KeyC'],lock:['Tab','Mouse1','KeyT'],pause:['Escape','KeyP'],c1:['Digit1'],c2:['Digit2'],c3:['Digit3']};
const PAD={light:[2],heavy:[3],dodge:[1],jump:[0],parry:[4],leap:[5],storm:[6],throw:[7],lock:[11],pause:[9],c1:[14],c2:[12],c3:[15]};
export class Input{ constructor(el){ this.el=el;this.down=new Set();this.pressed=new Set();this.mx=this.my=0;this.sens=+(localStorage.getItem('lg.sens')||1);this.inv=localStorage.getItem('lg.inv')==='1';this.on=false;this.pad=false;this.prev={};this.map={};for(const k in BTN)for(const c of BTN[k])this.map[c]=k;
  const key=(e,d)=>{ if(!this.on&&d)return; const c=e.code; if(this.map[c]||/^Key[WASD]$|^Arrow/.test(c))e.preventDefault(); if(d){if(!e.repeat){this.down.add(c);this.pressed.add(c);}this.pad=false;}else this.down.delete(c); };
  addEventListener('keydown',e=>key(e,true));addEventListener('keyup',e=>key(e,false)); addEventListener('blur',()=>{this.down.clear();this.onBlur?.();});
  el.addEventListener('mousedown',e=>{if(!this.on)return;e.preventDefault();if(!this.locked){this.grab();if(!this.noLock)return;}this.down.add('Mouse'+e.button);this.pressed.add('Mouse'+e.button);this.pad=false;}); addEventListener('mouseup',e=>this.down.delete('Mouse'+e.button)); el.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('mousemove',e=>{if(!this.on||!(this.locked||(this.noLock&&e.buttons)))return;const cl=v=>Math.max(-220,Math.min(220,v));this.mx+=cl(e.movementX);this.my+=cl(e.movementY);}); addEventListener('wheel',e=>{if(this.on)this.wheel=Math.sign(e.deltaY);},{passive:true});
  document.addEventListener('pointerlockchange',()=>{const was=this.locked;this.locked=document.pointerLockElement===el;if(was&&!this.locked&&this.on)this.onUnlock?.();}); document.addEventListener('pointerlockerror',()=>{this.noLock=true;}); }
 grab(){ if(this.el.requestPointerLock){const p=this.el.requestPointerLock();p?.catch?.(()=>{});}else this.noLock=true; }
 free(){ if(document.pointerLockElement)document.exitPointerLock(); }
 clear(){for(const n in PAD)this.prev[n]=true;this.down.clear();this.pressed.clear();this.mx=this.my=0;}
 // camYaw: where the camera looks
 read(camYaw,dt){ const d=this.down,k=c=>d.has(c)?1:0; let f=k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown'),s=k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft'); const out={hit:{},held:{},lx:this.mx*.0023*this.sens,ly:this.my*.0021*this.sens*(this.inv?-1:1),wheel:this.wheel||0}; this.mx=this.my=0;this.wheel=0;
  for(const n in BTN){out.held[n]=BTN[n].some(c=>d.has(c));out.hit[n]=BTN[n].some(c=>this.pressed.has(c));} this.pressed.clear(); let l=hyp(f,s);if(l>1){f/=l;s/=l;l=1;}
  const g=navigator.getGamepads?.()?.[Symbol.iterator]?[...navigator.getGamepads()].find(p=>p&&p.connected):null; if(g){const dz=(x,y)=>{const m=hyp(x,y);if(m<.16)return[0,0];const q=Math.min(1,(m-.16)/.8)/m;return[x*q,y*q];};const [ax,ay]=dz(g.axes[0]||0,g.axes[1]||0),[bx,by]=dz(g.axes[2]||0,g.axes[3]||0);if(ax||ay){s=ax;f=-ay;l=Math.min(1,hyp(ax,ay));this.pad=true;}out.lx+=bx*Math.abs(bx)*3.4*dt*this.sens;out.ly+=by*Math.abs(by)*2.4*dt*this.sens*(this.inv?-1:1);for(const n in PAD){const v=PAD[n].some(i=>g.buttons[i]?.pressed);if(v){out.held[n]=true;if(!this.prev[n]){out.hit[n]=true;this.pad=true;}}this.prev[n]=v;}}
  out.mag=l; const x=Math.sin(camYaw)*f-Math.cos(camYaw)*s,z=Math.cos(camYaw)*f+Math.sin(camYaw)*s; out.dir=Math.atan2(x,z); out.sprint=out.held.dodge&&l>.4; return out; } }
export const idle=()=>({hit:{},held:{},lx:0,ly:0,mag:0,dir:0,sprint:false,wheel:0});
