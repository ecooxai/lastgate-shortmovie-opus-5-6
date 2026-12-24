import subprocess,sys,numpy as np
a,b=int(sys.argv[1]),int(sys.argv[2]); W,H=160,90
p=subprocess.run(['ffmpeg','-v','error','-framerate','30','-start_number',str(a),'-i','out/final/f_%05d.jpg','-frames:v',str(b-a),'-vf',f'scale={W}:{H}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(p,np.uint8).reshape(-1,H,W).astype(float); d=np.abs(np.diff(f,axis=0)).mean((1,2)); m=f.mean((1,2))
print('n',len(f),'dups',[a+i+1 for i in np.where(d<.02)[0]]); print('jumps',[(a+i+1,round((a+i+1)/30,2),round(d[i],1)) for i in np.where(d>45)[0]])
# single-frame outliers
o=[a+i for i in range(1,len(f)-1) if np.abs(f[i]-f[i-1]).mean()>9 and np.abs(f[i]-f[i+1]).mean()>9 and np.abs(f[i-1]-f[i+1]).mean()<6]; print('single outliers',o); print('dark',[a+i for i in np.where(m<4)[0]])
