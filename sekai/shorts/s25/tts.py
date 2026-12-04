import wave,io,json
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
B='/home/claude/vv'
ort=Onnxruntime.load_once(filename=f"{B}/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3")
syn=Synthesizer(ort, OpenJtalk(f"{B}/open_jtalk_dic_utf_8-1.11"))
with VoiceModelFile.open(f"{B}/vvms/15.vvm") as m: syn.load_voice_model(m)
L=["センキュウヒャクゴジュウネン、アメリカ空軍は、ヨンセンロクジュウサンニンのパイロットから、平均的な体の男を探した。",
   "身長、胸まわり、腕の長さ。ジュッカショ全部が、真ん中あたりの人だ。",
   "センゴジュウゴニン、サンビャクニニン、ヒャクヨンジュウサンニン。",
   "ジュッカショメで、残ったのは、ゼロニン。",
   "では、あなたは、普通だろうか。",
   "続きは、本編で。"]
d=[]
for k,t in enumerate(L):
    q=syn.create_audio_query(t,13);q.speed_scale=1.15;w=syn.synthesis(q,13);open(f'v{k}.wav','wb').write(w)
    print(q.kana)
    with wave.open(io.BytesIO(w)) as f:d.append(round(f.getnframes()/f.getframerate(),2))
json.dump(d,open('durs.json','w'));print(d,sum(d))
