# scene 2 ambience: street hum+rain -> soft room tone -> muffled rain on glass (noise beds only)
import numpy as np,wave
sr=48000;D=12.8;n=int(sr*D);r=np.random.default_rng(8);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
S=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((t-a)/(b-a),0,1))
street=np.cos(S(4.5,5.5)*np.pi/2);rn=np.sin(S(8.5,9.5)*np.pi/2);rm=np.sin(S(4.5,5.5)*np.pi/2)*np.cos(S(8.5,9.5)*np.pi/2)
def lin(a): # level each bed to the same perceived loudness
    return a/np.sqrt((np.fft.irfft(np.fft.rfft(a)*np.where(f>150,1,.35),n)**2).mean())
mono=[noise(bp(500,6500,-.5)),noise(bp(45,320,-.8)),noise(bp(70,600,-.9)),noise(bp(250,3000,-.7))]
out=[]
for k in (0,1):
    w=lambda i,g:.75*mono[i]+.66*noise(g)
    s=lin(.5*w(0,bp(500,6500,-.5))+.62*w(1,bp(45,320,-.8)));a=lin(w(2,bp(70,600,-.9)));b=lin(w(3,bp(250,3000,-.7)))
    out.append(s*street+a*rm*.6+b*rn)
x=np.stack(out,1)*(np.minimum(1,t/.25)*np.minimum(1,(D-t)/.25))[:,None];x*=.02/np.sqrt((x**2).mean())
w=wave.open('amb2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
