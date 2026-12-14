# scene 8 ambience: soft paper settling + wind -> deep wind in the well -> faint far rain, very soft far rumble -> fluttering paper wings
import numpy as np,wave
sr=48000;D=14.9;n=int(round(sr*D));r=np.random.default_rng(31);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
I=lambda a,b:np.interp(t,a,b)
def slow(dt,lo,hi):
    g=np.arange(0,D+2*dt,dt);v=lo+(hi-lo)*r.random(len(g));k=int(dt*sr)|1;w=np.hanning(k);return np.convolve(np.interp(t,g,v),w/w.sum(),'same')
out=[]
for c in (0,1):
    wind=noise(bp(130,650,-.6))*slow(.9,.45,1)*I([0,1.2,3.6,5,7.4,8.5,11.6,13,14.9],[.15,.35,.6,.9,.95,.7,.6,.4,.3])
    gr=np.zeros(n)
    for _ in range(170):
        a=.9+2.6*r.random();gr+=(.2+r.random()**2)*np.exp(-.5*((t-a)/(.05+.1*r.random()))**2)
    paper=noise(bp(900,5000,-.4))*(gr/gr.max())*.9+noise(bp(700,3500,-.5))*np.exp(-.5*((t-1.0)/.16)**2)*.35
    rain=noise(bp(1400,7000,-.35))*slow(.3,.8,1)*I([0,7.4,8.8,11.6,12.9,14.9],[0,0,.42,.45,0,0])
    rum=sum(noise(bp(35,110,-.3))*np.exp(-.5*((t-a)/.45)**2)*.3 for a in (9.8,10.9))
    fl=np.zeros(n)                                    # soft wing beats, many birds slightly out of step
    for _ in range(26):
        rate=3.2+1.1*r.random();ph=r.random();a0=11.9+1.6*r.random();beat=np.maximum(0,np.sin(2*np.pi*(rate*t+ph)))**4
        fl+=beat*np.clip((t-a0)/.7,0,1)*(.4+.6*r.random())
    wings=noise(bp(500,3600,-.5))*fl/fl.max()*.95
    out.append(wind+paper+rain+rum+wings+noise(bp(50,300,-.8))*.06)
x=np.stack(out,1)*(np.minimum(1,t/.2)*np.minimum(1,(D-t)/.25))[:,None];x*=.0195/np.sqrt((x**2).mean())
w=wave.open('amb8.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
