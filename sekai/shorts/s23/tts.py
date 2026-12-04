import wave,io,json
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
B='/home/claude/vv'
ort=Onnxruntime.load_once(filename=f"{B}/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3")
syn=Synthesizer(ort, OpenJtalk(f"{B}/open_jtalk_dic_utf_8-1.11"))
with VoiceModelFile.open(f"{B}/vvms/15.vvm") as m: syn.load_voice_model(m)
L=["初体験の平均年齢は、ニジュッテンサンサイ。5年後も、まったく同じ。",
   "でも、独身の若者の、ほぼ半分は、まだ経験していない。",
   "平均は、電車に乗った人の年齢だけで、計算するからだ。",
   "ホームに残った人は、数えられない。",
   "続きは、本編で。"]
d=[]
for k,t in enumerate(L):
    q=syn.create_audio_query(t,13);q.speed_scale=1.15;print(q.kana if hasattr(q,'kana') else '');w=syn.synthesis(q,13);open(f'v{k}.wav','wb').write(w)
    with wave.open(io.BytesIO(w)) as f:d.append(round(f.getnframes()/f.getframerate(),2))
json.dump(d,open('durs.json','w'));print(d,sum(d))
