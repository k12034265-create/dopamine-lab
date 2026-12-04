# ショートの音声：ナレーション＋小さなピアノ（ループに合わせて最後をフェード）。効果音なし。
import numpy as np, wave, json
D=json.load(open('durs.json'));G=0.35;S=[0.1]
for k in range(1,len(D)): S.append(S[k-1]+D[k-1]+G)
END=S[-1]+D[-1]+0.6;TOTAL=END+0.45;SR=48000;N=int(TOTAL*SR)
nar=np.zeros(N+SR)
for k in range(len(D)):
    with wave.open(f'v{k}.wav') as w: sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    a=np.interp(np.arange(0,len(a)*SR/sr)/(SR/sr),np.arange(len(a)),a);s=int(S[k]*SR);nar[s:s+len(a)]+=a
nar=nar[:N];t=np.arange(N)/SR
def pluck(f,dur,amp):
    n=int(dur*SR);tt=np.arange(n)/SR;return amp*np.exp(-tt*3.2)*np.minimum(1,tt/.006)*(np.sin(2*np.pi*f*tt)+.3*np.sin(4*np.pi*f*tt)*np.exp(-tt*4))
P=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];bar=2.4;bg=np.zeros(N+SR*3);b0=0;k=0
while b0<TOTAL:
    ch=P[k%4]
    for j,i in enumerate([0,1,2,1,0,2,1,2]):
        p=pluck(ch[i]*(2 if j in(2,5) else 1),1.4,.5 if j==0 else .3);s=int((b0+j*bar/8)*SR);bg[s:s+len(p)]+=p
    b0+=bar;k+=1
bg=bg[:N]/np.max(np.abs(bg))*0.05
fade=np.clip(np.minimum(t/0.05,(TOTAL-t)/0.4),0,1)
x=(nar*.95+bg)*fade;x/=max(1,np.max(np.abs(x))/.95)
with wave.open('a.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
print(TOTAL)
