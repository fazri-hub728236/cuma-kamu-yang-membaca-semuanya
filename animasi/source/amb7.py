# scene 7 ambience: morning street fades to near silence -> soft rustling of many pages -> gentle page turns -> quiet
import numpy as np,wave
sr=48000;D=7.5;n=int(round(sr*D));r=np.random.default_rng(23);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
S=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((t-a)/(b-a),0,1))
env=.02+.98*np.interp(t,[0,1.4,2.2,3.3,3.9,4.4,6.4,7.5],[0,0,.35,1,.55,.3,.2,.12])
FL=[(3.85,.6),(4.46,.3),(4.76,.31),(5.08,.33),(5.43,.38),(5.84,.62)]
out=[]
for c in (0,1):
    gr=np.zeros(n)                                   # many small paper flutters
    for _ in range(420):
        a=1.5+5.5*r.random()**1.5;d=.05+.12*r.random();gr+=(.2+r.random()**2)*np.exp(-.5*((t-a)/d)**2)
    gr/=gr.max()
    rust=noise(bp(900,5200,-.35))*(.25+gr)*env
    air=noise(bp(140,900,-.7))*env*.5
    turn=sum(np.exp(-.5*((t-a-d*.55)/(d*.28))**2) for a,d in FL)*noise(bp(700,3800,-.5))*.22
    street=noise(bp(90,2500,-.8))*(1-S(0,1.15))*.55
    base=noise(bp(50,300,-.8))*.05
    out.append(street+rust+air+turn+base)
x=np.stack(out,1)*(np.minimum(1,t/.1)*np.minimum(1,(D-t)/.25))[:,None];x*=.0155/np.sqrt((x**2).mean())
w=wave.open('amb7.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
