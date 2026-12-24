# one 3-minute soundtrack out of six mixes: every part rings on under the start of the next
import numpy as np,wave,sys
R=48000
def rd(f):
    w=wave.open(f);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float64)/32768;return a
L=180*R;out=np.zeros((L+4*R,2));rng=np.random.default_rng(5)
def fftconv(a,h):
    n=len(a)+len(h)-1;N=1<<(n-1).bit_length();return np.fft.irfft(np.fft.rfft(a,N)*np.fft.rfft(h,N),N)[:n]
for p in range(1,7):
    a=rd(f'out/j{p}_mix.wav');s=(p-1)*30*R;b=a[:30*R].copy()
    out[s:s+len(b)]+=b
    if p==6: break
    t=a[30*R:];k=np.linspace(1,0,len(t))[:,None]**1.2;out[s+30*R:s+30*R+len(t)]+=t*k
    # the room itself keeps ringing: a darkening two second tail of the last moments
    n=int(2.4*R);u=np.arange(n)/R;src=a[int(28.3*R):30*R]
    for c in range(2):
        h=rng.standard_normal(n)*np.exp(-u*2.0)*np.minimum(1,u*60);H=np.fft.rfft(h);f=np.fft.rfftfreq(n,1/R);h=np.fft.irfft(H/(1+(f/2200)**2)**.5*(f>50),n);h/=np.sqrt((h**2).sum())
        y=fftconv(src[:,c],h)[len(src):];m=min(len(y),len(out)-s-30*R);out[s+30*R:s+30*R+m,c]+=y[:m]*.55
out=out[:L];pk=np.abs(out).max();print('peak',pk)
out=np.where(np.abs(out)>.8,np.sign(out)*(.8+.09*np.tanh((np.abs(out)-.8)/.09)),out)
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767+rng.uniform(-.5,.5,out.shape)).round().clip(-32767,32767).astype(np.int16).tobytes())
def db(t,d=.5):
    x=out[int(t*R):int((t+d)*R)];return round(20*np.log10(max(1e-6,np.sqrt((x**2).mean()))),1)
for j in range(1,6): print('join',j*30,[db(j*30+o) for o in(-1.5,-1,-.5,0,.5,1,1.5,2)])
