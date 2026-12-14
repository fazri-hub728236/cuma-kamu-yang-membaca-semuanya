# barely-audible city night bed + soft rain (shaped noise only: no events, no tones)
import numpy as np,wave
sr=48000;n=int(sr*8.6);r=np.random.default_rng(5);f=np.fft.rfftfreq(n,1/sr)
def noise(g): 
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n); return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
slow=lambda:(lambda m:m/np.abs(m).max())(np.fft.irfft(np.fft.rfft(r.standard_normal(n))*(f<.45),n))
mr,mc=noise(bp(500,6500,-.5)),noise(bp(45,320,-.8)); wash=noise(bp(180,900,-.6))
sw=1+.35*slow(); out=[]
for k in (0,1):
    rain=.75*mr+.66*noise(bp(500,6500,-.5)); city=.8*mc+.5*noise(bp(45,320,-.8)); cars=.8*wash+.5*noise(bp(180,900,-.6))
    out.append(rain*.5+city*.62*sw+cars*.2*(1+.8*slow()))
x=np.stack(out,1);t=np.arange(n)/sr
x*=(np.minimum(1,t/.4)*np.minimum(1,(8.6-t)/.25))[:,None]
x*=.02/np.sqrt((x**2).mean())
w=wave.open('amb.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
