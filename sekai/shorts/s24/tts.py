import wave,io,json,sys
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
B='/home/claude/vv'
ort=Onnxruntime.load_once(filename=f"{B}/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3")
syn=Synthesizer(ort, OpenJtalk(f"{B}/open_jtalk_dic_utf_8-1.11"))
with VoiceModelFile.open(f"{B}/vvms/15.vvm") as m: syn.load_voice_model(m)
L=["60代の貯蓄、平均はニセンロッピャクハチジュウサンマンえん。でも真ん中は、センヨンヒャクマンえん。",
   "ひとり暮らしなら、真ん中は300万円。3人に1人は、0円。",
   "毎月3万6000円の赤字なら、300万円は、71歳で0円。",
   "あなたの通帳は、何歳で0円？",
   "続きは、本編で。"]
d=[]
for k,t in enumerate(L):
    q=syn.create_audio_query(t,13);q.speed_scale=1.15;w=syn.synthesis(q,13);open(f'v{k}.wav','wb').write(w)
    print(q.kana)
    with wave.open(io.BytesIO(w)) as f:d.append(round(f.getnframes()/f.getframerate(),2))
json.dump(d,open('durs.json','w'));print(d,sum(d))
