# scene 9 ambience: fluttering wings / soft air -> park chatter, light wind, distant street -> the park drifts away at the end
import numpy as np,wave
sr=48000;D=22.1;n=int(round(sr*D));r=np.random.default_rng(37);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
I=lambda a,b:np.interp(t,a,b)
def slow(dt,lo,hi):
    g=np.arange(0,D+2*dt,dt);v=lo+(hi-lo)*r.random(len(g));k=int(dt*sr)|1;w=np.hanning(k);return np.convolve(np.interp(t,g,v),w/w.sum(),'same')
def chatter():                                        # wordless babble, several soft voices
    y=np.zeros(n);g=np.arange(0,D+.2,.13)
    for c in (260,330,420,560,720,950,1250,1650,2200):
        y+=noise(bp(c*.85,c*1.15,0))*np.interp(t,g,r.random(len(g))**2)*(400/c)**.65
    return y/np.sqrt((y**2).mean())
c0=chatter();out=[]
for c in (0,1):
    fl=np.zeros(n)
    for _ in range(26):
        a=3.2+1.1*r.random();ph=r.random();fl+=np.maximum(0,np.sin(2*np.pi*(a*t+ph)))**4*(.4+.6*r.random())
    wings=noise(bp(500,3600,-.5))*fl/fl.max()*I([0,1.4,2.3,22.1],[.85,.8,0,0])
    air=noise(bp(130,700,-.6))*slow(1.1,.5,1)*I([0,2,3.2,5,17,20,22.1],[.35,.5,.6,.32,.32,.55,.5])
    park=(.78*c0+.5*chatter())*slow(.8,.75,1)*I([0,3.3,4.8,16,18,20,22.1],[0,0,.95,.95,.85,.3,.22])
    street=noise(bp(45,260,-.7))*slow(1.5,.5,1)*I([0,3.3,5,18,20.5,22.1],[0,0,.4,.4,.25,.2])
    steam=noise(bp(2500,8000,-.3))*slow(.6,.2,1)*I([0,4,5,17.5,19.5,22.1],[0,0,.07,.07,0,0])
    out.append(wings+air+park+street+steam)
x=np.stack(out,1)*(np.minimum(1,t/.2)*np.minimum(1,(D-t)/.25))[:,None];x*=.0195/np.sqrt((x**2).mean())
w=wave.open('amb9.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
