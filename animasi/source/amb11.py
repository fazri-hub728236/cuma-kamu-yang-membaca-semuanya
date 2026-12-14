exec(open('amb9.py').read().split("c0=chatter()")[0].replace('D=22.1','D=28.8').replace('default_rng(37)','default_rng(47)'))
out=[];ch=np.zeros((n,2))
for _ in range(46):
    s=9.5+16.5*r.random();L=.07+.09*r.random();m=int(L*sr);i=int(s*sr);u=np.arange(m)/sr;f0=2600+1500*r.random();p=r.random();v=np.sin(2*np.pi*(f0*u+(r.random()-.5)*4000*u*u))*np.hanning(m)*(.3+.7*r.random())
    for k in range(1+int(3*r.random())):
        j=i+int(k*.13*sr)
        if j+m<n: ch[j:j+m]+=v[:,None]*[p,1-p]
for c in (0,1):
    whoosh=noise(bp(200,1600,-.6))*slow(.35,.3,1)*I([0,.6,1.6,2.9,3.6,6.6,7.5,28.8],[.3,.6,1,.8,.4,.35,0,0])
    air=noise(bp(130,700,-.6))*slow(1.3,.5,1)*I([0,3,8,15,24,28.8],[.4,.35,.45,.5,.55,.5])
    out.append(whoosh+air+ch[:,c]*.9)
x=np.stack(out,1)*(np.minimum(1,t/.2)*np.minimum(1,(D-t)/1.5))[:,None];x*=.0185/np.sqrt((x**2).mean())
w=wave.open('amb11.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
