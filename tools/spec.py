import sys,wave,numpy as np
from PIL import Image
rows=[]
for f in sys.argv[2:]:
    w=wave.open(f);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).mean(1)/32768
    N=4096;hop=720;win=np.hanning(N);n=(len(x)-N)//hop
    S=np.array([np.abs(np.fft.rfft(x[i*hop:i*hop+N]*win)) for i in range(n)]).T
    fr=np.geomspace(30,16000,260);idx=(fr*N/sr).astype(int);D=20*np.log10(S[idx]+1e-4)
    D=np.clip((D+20)/70,0,1);im=(D[::-1]*255).astype(np.uint8)
    rows.append(np.pad(im,((0,6),(0,0)),constant_values=128))
a=np.vstack(rows);r=np.clip(a*1.6,0,255);g=np.clip(a*1.6-100,0,255);b=np.clip(a.astype(int)*0.9+20,0,255)
Image.fromarray(np.dstack([r,g,b]).astype(np.uint8)).save(sys.argv[1])
