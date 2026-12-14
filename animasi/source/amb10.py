# scene 10 ambience: distant park -> near silence during the breath -> softly returning
exec(open('amb9.py').read().split("c0=chatter()")[0].replace('D=22.1','D=11.7').replace('default_rng(37)','default_rng(41)'))
c0=chatter();out=[]
E_=I([0,1.5,3,4.5,6.4,8,9.6,11.7],[.42,.28,.12,.03,.03,.2,.75,.95])
for c in (0,1):
    park=(.78*c0+.5*chatter())*slow(.8,.75,1)*E_
    air=noise(bp(130,700,-.6))*slow(1.1,.6,1)*I([0,3,5,7,9.5,11.7],[.5,.26,.12,.14,.34,.36])
    street=noise(bp(45,260,-.7))*slow(1.5,.5,1)*I([0,3,5,7,9.5,11.7],[.22,.12,.05,.06,.3,.36])
    out.append(park+air+street)
x=np.stack(out,1)*(np.minimum(1,t/.2)*np.minimum(1,(D-t)/.25))[:,None];x*=.0165/np.sqrt((x**2).mean())
w=wave.open('amb10.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
