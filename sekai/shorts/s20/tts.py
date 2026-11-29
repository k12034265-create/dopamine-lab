import wave,io,json
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
B='/home/claude/vv'
ort=Onnxruntime.load_once(filename=f"{B}/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3")
syn=Synthesizer(ort, OpenJtalk(f"{B}/open_jtalk_dic_utf_8-1.11"))
with VoiceModelFile.open(f"{B}/vvms/15.vvm") as m: syn.load_voice_model(m)
L=["ニーサ口座の、ミッツニヒトツは、イチネンで、ゼロエン。",
   "なのに、使っている人の、フタリニヒトリが、「ニーサビンボーかも」と感じている。",
   "本当の罠は、暴落と急な出費が、同じ時期に来ること。下がった株を、売るしかなくなる。",
   "あなたの貯金は、生活費の、ナンカゲツブン？"]
d=[]
for k,t in enumerate(L):
    q=syn.create_audio_query(t,13);q.speed_scale=1.15;w=syn.synthesis(q,13);open(f'v{k}.wav','wb').write(w)
    with wave.open(io.BytesIO(w)) as f:d.append(round(f.getnframes()/f.getframerate(),2))
json.dump(d,open('durs.json','w'));print(d,sum(d))
