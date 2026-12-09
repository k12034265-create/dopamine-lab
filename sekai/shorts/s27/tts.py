import wave,io,json
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
B='/home/claude/vv'
ort=Onnxruntime.load_once(filename=f"{B}/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3")
syn=Synthesizer(ort, OpenJtalk(f"{B}/open_jtalk_dic_utf_8-1.11"))
with VoiceModelFile.open(f"{B}/vvms/15.vvm") as m: syn.load_voice_model(m)
L=["初めてのデートで、全部か、多めに払いたいという男性は、68％。",
   "では、「半々がいい」と答えた女性は、何％だろう？",
   "答えは、67.8％。同じ68％が、テーブルの両側で、反対を向いている。",
   "しかも、「男が払うべき」と一番強く思っているのは、女性ではなかった。",
   "続きは、本編で。"]
d=[]
for k,t in enumerate(L):
    q=syn.create_audio_query(t,13);q.speed_scale=1.15;w=syn.synthesis(q,13);open(f'v{k}.wav','wb').write(w)
    print(q.kana)
    with wave.open(io.BytesIO(w)) as f:d.append(round(f.getnframes()/f.getframerate(),2))
json.dump(d,open('durs.json','w'));print(d,sum(d))
