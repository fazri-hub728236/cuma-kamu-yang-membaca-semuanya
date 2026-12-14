# scene 6 ambience: wind -> muffled party/TV through walls -> almost silent bathroom -> hallway murmur -> soft alarm + morning street
import numpy as np,wave
sr=48000;D=15.8;n=int(round(sr*D));r=np.random.default_rng(17);f=np.fft.rfftfreq(n,1/sr);t=np.arange(n)/sr
def noise(g):
    x=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*g,n);return x/np.sqrt((x**2).mean())
bp=lambda lo,hi,p:(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4))*np.maximum(f,20)**p
S=lambda a,b:(lambda x:x*x*(3-2*x))(np.clip((t-a)/(b-a),0,1))
win=lambda a,b,c,d:S(a,b)*(1-S(c,d))
def lin(a):return a/np.sqrt((np.fft.irfft(np.fft.rfft(a)*np.where(f>150,1,.35),n)**2).mean())
def murmur(hi): # wordless babble
    y=np.zeros(n);g=np.arange(0,D+.2,.12)
    for c in (300,420,560,700,900,1150,1500,1900,2400):
        if c>hi:continue
        y+=noise(bp(c*.85,c*1.15,0))*np.interp(t,g,r.random(len(g))**2)*(400/c)**.6
    return y
thump=.45+.55*np.exp(-((t*2.1)%1)*5)           # muffled party felt through the walls
tv=np.interp(t,np.arange(0,D+.3,.23),r.random(len(np.arange(0,D+.3,.23))))
TAPS=[11.55,12.2,12.8]
ring=win(10.75,10.8,14.2,14.9)
for x in TAPS[:2]: ring=ring*(1-((t>x)&(t<x+.3)))
ring=ring*(1-((t>12.8)&(t<13.6)))
k=np.ones(480)/480;ring=np.convolve(ring,k,'same')
beep=(((t*4)%1)<.45)*1.0;beep=np.convolve(beep,k,'same')
alarm=(np.sin(2*np.pi*784*t)+.35*np.sin(2*np.pi*1175*t))*beep*ring
m1=murmur(800);m2=murmur(2600);w0,w1,w2,w3=[noise(bp(*a)) for a in((180,900,-.6),(45,180,-.6),(60,700,-.9),(90,2500,-.8))]
out=[]
for c in (0,1):
    d=lambda b:.75*b+.66*noise(bp(120,1200,-.8))*.35
    wind=lin(w0);party=lin(.8*w1*thump+.5*m1+.35*w2*tv);room=lin(w2);hall=lin(d(m2)+.2*w3);street=lin(w3+.25*m2)
    out.append(wind*(1-S(.6,1.3))*.8+party*win(.6,1.2,4.0,5.2)*1.0+room*win(4.2,5.2,7.8,8.5)*.42+hall*win(7.7,8.6,10.2,10.65)*1.0+street*S(10.7,12.5)*.75+alarm*.22)
x=np.stack(out,1)*(np.minimum(1,t/.25)*np.minimum(1,(D-t)/.25))[:,None];x*=.0215/np.sqrt((x**2).mean())
w=wave.open('amb6.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
