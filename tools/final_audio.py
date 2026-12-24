# the soundtrack of the whole film: 3 s of the titan's theme over the opening image, 2.4 s of the gate, then the six joined parts
import numpy as np,wave,sys
R=48000
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float64)/32768
f=rd('out/film_mix.wav');T0=float(sys.argv[2]) if len(sys.argv)>2 else 113.4
s=int((T0)*R);op=f[s:s+int(3.9*R)].copy();n=len(op);u=np.arange(n)/R
g=np.minimum(1,u/.06)*np.where(u<2.6,1,np.clip((3.9-u)/1.3,0,1)**1.3);op*=g[:,None]
G=rd('out/gate_mix.wav');a=3*R;b=a+int(2.4*R);out=np.zeros((len(f)+b,2));out[b:]+=f;out[:n]+=op;out[a:a+len(G)]+=G
out=np.where(np.abs(out)>.8,np.sign(out)*(.8+.09*np.tanh((np.abs(out)-.8)/.09)),out)
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out.clip(-.98,.98)*32767).round().astype(np.int16).tobytes())
db=lambda a:round(float(20*np.log10(max(1e-6,np.sqrt((a**2).mean())))),1)
print('opening',[db(out[int(i*.5*R):int((i*.5+.5)*R)]) for i in range(16)])
print('theme candidates',{t:[db(f[int((t+k*.5)*R):int((t+k*.5+.5)*R)]) for k in range(6)] for t in(112.2,113.0,113.4,114.0,117.6)})
