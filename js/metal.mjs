// torn machine parts for debris: bent plates, beams, pipes, cables. about 1.6 units across. met* use the machine's materials, mt* the Titan's
import {B} from './geo.mjs'; import {rng,T,RX,RY,RZ,mul3} from './m.mjs'; import {R} from './robot.mjs'; import {C} from './city.mjs';
export function metalParts(P){ const make=(pre,K)=>{let n=0;const put=f=>{const b=new B(),r=rng(880+n);f(b,r);P[pre+n++]=b.done();};
 // armour plate folded over in steps, one end ragged
 put((b,r)=>{let X=T(-.8,0,0);for(let i=0;i<6;i++){X=mul3(X,RZ(4+i*5));const w=.62-(i===5?.2:0)+.06*r();b.box([.15,0,(i%2)*.03],[.16,.045,w],.018,i%3===1?K.ACC:K.ARM,X);b.box([.15,-.06,0],[.03,.05,w*.9],.01,K.DRK,X);X=mul3(X,T(.29,0,0));}for(let i=0;i<4;i++)b.box([.06,0,-.45+i*.3],[.06+.10*r(),.03,.07],.01,K.STL,mul3(X,RZ(20*r())));});
 // cut-cornered shield torn along one side, dark lining, rivets
 put((b,r)=>{const p=[[-.8,-.5],[-.1,-.62],[.25,-.38],[.5,-.52],[.82,-.1],[.55,.12],[.7,.4],[.1,.66],[-.55,.55]];b.prism(p,.05,.02,K.ARM);b.prism(p.map(q=>[q[0]*.82,q[1]*.8]),.05,.015,K.DRK,T(0,0,-.05));for(let i=0;i<p.length;i++)b.box([p[i][0]*.8,p[i][1]*.8,.06],[.035,.035,.025],.01,K.STL);b.box([-.15,.1,.07],[.42,.07,.03],.012,K.ACC,RZ(18));});
 // I-beam with a kink
 put((b,r)=>{for(const[s,a]of[[-1,14],[1,-22]]){const X=mul3(RZ(a),T(s*.46,0,0));b.box([0,.15,0],[.5,.028,.15],.01,K.FRM,X);b.box([0,-.15,0],[.5,.028,.15],.01,K.FRM,X);b.box([0,0,0],[.48,.14,.025],.008,K.STL,X);for(let i=0;i<3;i++)b.box([-.3+i*.3,0,0],[.02,.13,.12],.006,K.DRK,X);}});
 // broken pipes held by a bracket
 put((b,r)=>{for(let i=0;i<4;i++){const y=(i-1.5)*.17,e=.5+r()*.45;b.tube([[-.8+.2*r(),y,0],[-.3,y,.02],[.15,y+.05,.06],[e*.7,y+.2*(r()-.3),.2],[e,y+.3*(r()-.2),.42]],.05+.03*r(),9,i%2?K.STL:K.RUB);}b.box([-.35,0,0],[.07,.40,.13],.02,K.ACC);});
 // cables still fixed to a joint block
 put((b,r)=>{b.box([-.55,0,0],[.2,.24,.2],.05,K.FRM);b.box([-.55,0,.2],[.12,.13,.05],.02,K.STL);for(let i=0;i<6;i++){const a=i*1.05,q=[];for(let k=0;k<9;k++){const u=k/8;q.push([-.4+1.25*u,.14*Math.sin(a)+.32*u*Math.sin(a+u*3+r()*.3),.14*Math.cos(a)+.32*u*Math.cos(a*1.3+u*4)]);}b.tube(q,.028,6,i%3?K.DRK:K.RUB);}});
 // vent box with fins, one wall gone
 put((b,r)=>{b.box([0,-.25,0],[.62,.04,.42],.015,K.ARM);b.box([-.6,0,0],[.04,.28,.42],.015,K.ARM);b.box([0,0,-.4],[.6,.28,.03],.012,K.ACC,RX(8));for(let i=0;i<7;i++)b.box([-.45+i*.15,0,0],[.014,.22,.36],0,i%3===2?K.STL:K.DRK,RZ((r()-.5)*24));});
 // ram: cylinder and polished rod with a torn eye
 put((b,r)=>{b.tube([[-.8,0,0],[.05,0,0]],.17,12,K.FRM);b.tube([[.04,0,0],[.10,0,0]],.20,12,K.ACC);b.tube([[.1,0,0],[.5,.02,0],[.82,.12,0]],.075,10,K.STL);b.box([-.86,0,0],[.12,.13,.09],.03,K.DRK);b.box([.86,.14,0],[.09,.12,.07],.03,K.STL,RZ(12));});};
 make('met',R);make('mt',{ARM:C.MTL,ACC:C.RUST,FRM:C.MTL,STL:C.STL,RUB:C.DRK,DRK:C.DRK}); return P; }
export const MET=[0,1,2,3,4,5,6].map(i=>'met'+i), MTT=[0,1,2,3,4,5,6].map(i=>'mt'+i);
