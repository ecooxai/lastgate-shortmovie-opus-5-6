import sys,wave
try:
    import numpy as np
except ImportError:
    print('no numpy'); sys.exit()
for f in sys.argv[1:]:
    w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2)/32768
    m=x.mean(1);sd=(x[:,0]-x[:,1])/2
    P=np.abs(np.fft.rfft(m))**2;fr=np.fft.rfftfreq(len(m),1/sr)
    ed=[20,40,80,160,320,640,1280,2560,5120,10240,20000]
    b=[10*np.log10(P[(fr>=a)&(fr<c)].sum()/P.sum()+1e-12) for a,c in zip(ed,ed[1:])]
    print(f, 'octave dB', ' '.join('%5.1f'%v for v in b),'side/mid dB %.1f'%(10*np.log10((sd**2).mean()/(m**2).mean())))
    n=sr//2; print(' rms per .5s', ' '.join('%d'%(20*np.log10(np.sqrt((m[i:i+n]**2).mean())+1e-9)) for i in range(0,len(m)-n+1,n)))
