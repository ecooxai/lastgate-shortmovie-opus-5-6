import wave,array,math,sys
for f in sys.argv[1:]:
    w=wave.open(f);d=array.array('h',w.readframes(w.getnframes()));r=w.getframerate()*2
    print(f.split('/')[-1],[round(20*math.log10(math.sqrt(sum(v*v for v in d[int(i*.5*r):int((i+1)*.5*r):7])/max(1,len(d[int(i*.5*r):int((i+1)*.5*r):7])))/32768+1e-6)) for i in range(60)])
