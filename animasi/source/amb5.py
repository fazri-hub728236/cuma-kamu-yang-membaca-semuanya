# scene 5 ambience: wind carrying the page up, then soft rooftop wind over a faint far city (noise only)
import numpy as np,wave
sr=48000;D=8.2;n=int(sr*D);r=np.random.default_rng(13);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
S=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((t-a)/(b-a),0,1))
bump=lambda c,w:np.exp(-((t-c)/w)**2)
gust=.45+.6*bump(.6,.5)+.18*np.sin(t*1.1)+.25*bump(5.6,1.3)
flips=[.15,.5,4.6,5.4,6.1,6.9,7.6]
grain=np.interp(t,np.arange(0,D+.1,.018),r.random(len(np.arange(0,D+.1,.018))))
rus=(.06+sum(bump(c,.11) for c in flips))*(.35+.65*grain)
def lin(a): # level each bed to the same perceived loudness
    return a/np.sqrt((np.fft.irfft(np.fft.rfft(a)*np.where(f>150,1,.35),n)**2).mean())
mono=[noise(bp(500,6500,-.5)),noise(bp(45,320,-.8)),noise(bp(70,600,-.9)),noise(bp(250,3000,-.7))]
out=[]
for k in (0,1):
    w=lambda i,g:.75*mono[i]+.66*noise(g)
    hum=lin(.45*w(0,bp(500,6500,-.5))+.65*w(1,bp(45,320,-.8)));wd=lin(w(2,bp(180,900,-.6)));pg=lin(w(3,bp(1800,6500,-.3)))
    out.append(hum*(.6-.28*S(.4,1.3))+.75*wd*gust+.16*pg*rus)
x=np.stack(out,1)*(np.minimum(1,t/.25)*np.minimum(1,(D-t)/.25))[:,None];x*=.02/np.sqrt((x**2).mean())
w=wave.open('amb5.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
