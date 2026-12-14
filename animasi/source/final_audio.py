# Audio Final at unity gain + one continuous ambience bed (~-32 LUFS) from the scenes' own sound
import numpy as np,subprocess,sys,os,re
sr=48000;PD='C:/Users/NAMA-USER/OneDrive/Desktop/02 Cuma Kamu yang Membaca Semuanya/';FD='C:/Users/NAMA-USER/Videos/Konten Self Healing/02 Cuma Kamu yang Membaca Semuanya/'
S=[0,8.6,21.4,28.2,36,44.2,60,67.5,82.4,104.5,116.2,145]
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,'<f4').reshape(-1,2).astype(float)
def lufs(x):
    r=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype('<f4').tobytes(),capture_output=True).stderr.decode(errors='ignore')
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',r)[-1])
N=145*sr;bed=np.zeros((N,2));X=int(.6*sr)  # half of the crossfade
for i in range(11):
    p=PD+f'Scene {i+1:02d}.mp4'
    if not os.path.exists(p): print('MISSING',p);continue
    a,b=int(round(S[i]*sr)),int(round(S[i+1]*sr));x=rd(p);n=b-a;e=int(.32*sr)
    x=x[:n]; core=x[e:len(x)-e]                       # drop each scene's own fade in/out
    need_l=e+(X if i else 0);need_r=n-(len(x)-e)+(X if i<10 else 0)
    y=np.concatenate([core[1:need_l+1][::-1],core,core[-need_r-1:-1][::-1]])   # mirrored edges, so the sound never dips
    w=np.ones(len(y));r=np.sin(np.linspace(0,np.pi/2,2*X))
    if i: w[:2*X]=r
    if i<10: w[-2*X:]=r[::-1]
    s=a-(X if i else 0);bed[s:s+len(y)]+=y*w[:,None]
k=np.ones(N);k[:sr//2]=np.linspace(0,1,sr//2);k[-int(1.2*sr):]=np.linspace(1,0,int(1.2*sr));bed*=k[:,None]
l,_=lufs(bed);bed*=10**((-32-l)/20)
v=rd(FD+'Audio Final.wav');v=np.pad(v,((0,max(0,N-len(v))),(0,0)))[:N];m=v+bed
print('bed',lufs(bed),'| Audio Final',lufs(v),'| mix',lufs(m),'max',abs(m).max())
for t in S[1:11]:
    q=lambda a,b:20*np.log10(np.sqrt((bed[int(a*sr):int(b*sr)]**2).mean())+1e-9);print('join %.1f: before %.1f at %.1f after %.1f dB'%(t,q(t-1.6,t-.6),q(t-.3,t+.3),q(t+.6,t+1.6)))
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-c:a','pcm_s24le','final_audio.wav'],input=m.astype('<f4').tobytes(),check=True)
