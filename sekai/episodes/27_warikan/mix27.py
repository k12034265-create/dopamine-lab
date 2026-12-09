# 27話：ナレーション＋BGM（合成ピアノ・声の下でダッキング）。効果音なし。→ work/final_audio.wav
import numpy as np, wave, json, os
def ma(x,n):
    # 移動平均（np.convolve の mode='same' と同じ形、累積和で速く）
    c=np.concatenate([[0],np.cumsum(x)]);h=n//2;i=np.arange(len(x));a=np.clip(i-h,0,len(x));b=np.clip(i-h+n,0,len(x));return (c[b]-c[a])/n
H=os.path.dirname(os.path.abspath(__file__)); W=H+'/work'
TL=json.load(open(H+'/../../r27/src/tl.json')); SR=48000; FPS=30
st=0
for x in TL: x['start']=st/FPS; st+=x['frames']
total=st/FPS; N=int(total*SR)
nar=np.zeros(N+SR)
for x in TL:
    with wave.open(f"{W}/audio/{x['i']+1:02d}.wav") as w:
        sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    a=np.interp(np.arange(0,len(a)*SR/sr)/(SR/sr),np.arange(len(a)),a)
    s=int(x['start']*SR); nar[s:s+len(a)]+=a
nar=nar[:N]; t=np.arange(N)/SR
def pluck(f,dur,amp):
    n=int(dur*SR); tt=np.arange(n)/SR; env=np.exp(-tt*3.2)*np.minimum(1,tt/.006)
    return amp*env*(np.sin(2*np.pi*f*tt)+.35*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*4)+.12*np.sin(2*np.pi*3*f*tt)*np.exp(-tt*7))
# 少しあたたかい長調寄り（老後＝夕方の家）と短調寄りを章で交互に
PROG={0:[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]],
      1:[[174.6,220,261.6],[196,246.9,293.7],[164.8,207.7,246.9],[220,261.6,329.6]]}
bar=2.6; beat=bar/8
bgm=np.zeros(N+SR*4); pad=np.zeros_like(bgm)
parts=[];last=None
for x in TL:
    if x['part']!=last: parts.append(x['start']); last=x['part']
k=0;b0=0.0
while b0<total:
    pi=sum(1 for p in parts if p<=b0); ch=PROG[pi%2][k%4]
    for j,idx in enumerate([0,1,2,1,0,2,1,2]):
        f=ch[idx]*(2 if j in (2,5) else 1); s=int((b0+j*beat)*SR); p=pluck(f,1.6,.5 if j==0 else .3); bgm[s:s+len(p)]+=p
    bass=pluck(ch[0]/2,2.4,.6); s=int(b0*SR); bgm[s:s+len(bass)]+=bass
    n=int(bar*SR); tt=np.arange(n)/SR; e=np.sin(np.pi*tt/bar)**.5
    for f in ch: pad[s:s+n]+=.12*e*np.sin(2*np.pi*f/2*tt)
    k+=1; b0+=bar
bgm=(bgm+pad)[:N]; bgm=ma(bgm,6); bgm/=np.max(np.abs(bgm))
env=ma(np.abs(nar),int(SR*.05))
speak=(env>.01).astype(float); sm=int(SR*.35); speak=np.clip(ma(speak,sm)*1.5,0,1)
duck=(.085-.045*speak)*0.5
fade=np.clip(np.minimum(t/2.5,(total-t)/3),0,1); bgm=bgm*duck*fade
L=nar*.95+bgm; R=L.copy(); dl=int(SR*.012); R[dl:]=nar[dl:]*.95+bgm[:-dl]
mx=max(np.max(np.abs(L)),np.max(np.abs(R)))/.95; L/=max(1,mx); R/=max(1,mx)
with wave.open(W+'/final_audio.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([L,R],1)*32767).astype(np.int16).tobytes())
print(round(total,2),'s')
