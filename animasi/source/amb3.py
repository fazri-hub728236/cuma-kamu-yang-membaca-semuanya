# scene 3 ambience: rain on glass -> faint wordless schoolyard murmur -> city night hum (noise only)
import numpy as np,wave
sr=48000;D=6.8;n=int(sr*D);r=np.random.default_rng(9);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
S=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((t-a)/(b-a),0,1))
rn=np.cos(S(.7,1.3)*np.pi/2);rm=np.sin(S(.7,1.3)*np.pi/2)*np.cos(S(3.2,4.0)*np.pi/2);street=np.sin(S(3.2,4.0)*np.pi/2)
def murmur(): # many overlapping syllable-rate swells in voice-like bands; no words
    y=np.zeros(n)
    for c in (420,560,700,900,1150,1500,1900,2400):
        e=np.interp(t,np.arange(0,D+.2,.11),r.random(len(np.arange(0,D+.2,.11)))**2)
        y+=noise(bp(c*.85,c*1.15,0))*e*(500/c)**.6
    return y
def lin(a): # level each bed to the same perceived loudness
    return a/np.sqrt((np.fft.irfft(np.fft.rfft(a)*np.where(f>150,1,.35),n)**2).mean())
mono=[noise(bp(500,6500,-.5)),noise(bp(45,320,-.8)),noise(bp(70,600,-.9)),noise(bp(250,3000,-.7))]
out=[]
for k in (0,1):
    w=lambda i,g:.75*mono[i]+.66*noise(g)
    s=lin(.5*w(0,bp(500,6500,-.5))+.62*w(1,bp(45,320,-.8)));a=lin(murmur()+.25*w(2,bp(70,600,-.9)));b=lin(w(3,bp(250,3000,-.7)))
    out.append(s*street+a*rm*.8+b*rn)
x=np.stack(out,1)*(np.minimum(1,t/.25)*np.minimum(1,(D-t)/.25))[:,None];x*=.02/np.sqrt((x**2).mean())
w=wave.open('amb3.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
