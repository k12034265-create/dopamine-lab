# 25話：VOICEVOX 青山龍星ノーマル(13) 1.15 で全シーン合成 → work/audio/NN.wav と r25/src/tl.json、読みは work/kana.txt
import wave, io, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import script
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
B='/home/claude/vv'; EP=os.path.dirname(os.path.abspath(__file__)); W=EP+'/work'
ort=Onnxruntime.load_once(filename=f"{B}/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3")
syn=Synthesizer(ort, OpenJtalk(f"{B}/open_jtalk_dic_utf_8-1.11"))
with VoiceModelFile.open(f"{B}/vvms/15.vvm") as m: syn.load_voice_model(m)
SID=13; FPS=30; GAP=0.4
only=set(int(x) for x in sys.argv[1].split(',')) if len(sys.argv)>1 else None
def rd(t):
    for a,b in script.READINGS: t=t.replace(a,b)
    return t
def split_sub(s):
    if len(s)<=40: return [s]
    cs=[m.end() for m in re.finditer('、',s)]
    if not cs: return [s]
    c=min(cs,key=lambda x:abs(x-len(s)/2)); return [s[:c],s[c:]]
tl=[]; kana=[]; t0=0.0
old=json.load(open(W+'/tl_cache.json')) if os.path.exists(W+'/tl_cache.json') else {}
for i,(part,nar,*_) in enumerate(script.SCENES):
    fn=f"{W}/audio/{i+1:02d}.wav"
    if only is None or i in only or not os.path.exists(fn):
        q=syn.create_audio_query(rd(nar), SID); q.speed_scale=1.15
        w=syn.synthesis(q, SID); open(fn,'wb').write(w)
        old[str(i)]={'kana':q.kana,'nar':nar}
    with wave.open(fn) as f: dur=f.getnframes()/f.getframerate()
    kana.append(f"{i:02d} {nar}\n   {old[str(i)]['kana']}")
    sents=[x for x in re.split('(?<=[。？！])',nar) if x]; pieces=[p for s in sents for p in split_sub(s)]
    L=[len(rd(p)) for p in pieces]; tot=sum(L); acc=0; subs=[]
    for p,l in zip(pieces,L): subs.append([acc/tot*dur,(acc+l)/tot*dur,p]); acc+=l
    frames=round((dur+GAP+getattr(script,'GAPX',{}).get(i,0))*FPS)
    tl.append({'i':i,'part':part,'frames':frames,'start':t0,'dur':frames/FPS,'audio':round(dur,2),'subs':subs}); t0+=frames/FPS
json.dump(old,open(W+'/tl_cache.json','w'),ensure_ascii=False)
json.dump(tl,open(EP+'/../../r25/src/tl.json','w'),ensure_ascii=False)
open(W+'/kana.txt','w').write('\n'.join(kana))
print(len(tl), round(t0,1),'s')
