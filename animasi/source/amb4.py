# scene 4 ambience: wind swell + distant city hum + soft paper rustle while the pages flip (noise only)
import numpy as np,wave
sr=48000;D=7.8;n=int(sr*D);r=np.random.default_rng(11);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
S=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((t-a)/(b-a),0,1))
bump=lambda c,w:np.exp(-((t-c)/w)**2)
gust=.35+.9*bump(.8,.6)+.2*bump(3.2,1)+.6*bump(7.0,.7)
flips=[1.05,1.3,1.75,1.95,2.3,2.5,2.9,3.1,3.5,3.7,4.05,4.3,6.65,6.85,7.05,7.25]
grain=np.interp(t,np.arange(0,D+.1,.018),r.random(len(np.arange(0,D+.1,.018))))
rus=(.06+sum(bump(c,.11) for c in flips))*(.35+.65*grain)
def lin(a): # level each bed to the same perceived loudness
    return a/np.sqrt((np.fft.irfft(np.fft.rfft(a)*np.where(f>150,1,.35),n)**2).mean())
mono=[noise(bp(500,6500,-.5)),noise(bp(45,320,-.8)),noise(bp(70,600,-.9)),noise(bp(250,3000,-.7))]
out=[]
for k in (0,1):
    w=lambda i,g:.75*mono[i]+.66*noise(g)
    hum=lin(.45*w(0,bp(500,6500,-.5))+.65*w(1,bp(45,320,-.8)));wd=lin(w(2,bp(180,900,-.6)));pg=lin(w(3,bp(1800,6500,-.3)))
    out.append(.6*hum+.6*wd*gust+.42*pg*rus)
x=np.stack(out,1)*(np.minimum(1,t/.25)*np.minimum(1,(D-t)/.25))[:,None];x*=.02/np.sqrt((x**2).mean())
w=wave.open('amb4.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
