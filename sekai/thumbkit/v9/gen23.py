import sys, json; sys.path.insert(0,'..')
from picto import front
HEAD='<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../base2.css"></head><body>'
# A：大きな数字（⑤）＋ホームに残る人
sv='<defs><radialGradient id="bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#2a2030"/><stop offset="1" stop-color="#07060a"/></radialGradient></defs><rect width="1280" height="720" fill="url(#bg)"/>'
# 電車（右へ去る）
sv+='<g opacity=".95"><rect x="760" y="470" width="560" height="190" rx="22" fill="#c9ccd4"/><rect x="760" y="600" width="560" height="14" fill="#ff6fa8"/><rect x="760" y="616" width="560" height="10" fill="#3a8dff"/>'
for i in range(4): sv+=f'<rect x="{800+i*120}" y="500" width="84" height="70" rx="8" fill="#ffe9b8"/>'
sv+='</g>'
# ホーム
sv+='<rect x="0" y="660" width="1280" height="60" fill="#3b3842"/><rect x="0" y="660" width="1280" height="8" fill="#ffd23a"/>'
for k in range(8):
    x=60+k*86; sv+=front(x,662,170,'#6b6874',skirt=(k%2==1))
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="top:24px;font-size:120px">初体験の平均</div>'
html+='<div class="b" style="top:150px;font-size:250px"><span class="y">20.3歳</span>の<span class="r">罠</span></div>'
open('23a.html','w').write(html+'</body></html>')
# B：日本地図（②）＋問い
JP=json.load(open('../../r23/src/jp.json'))
NM='北海道 青森 岩手 宮城 秋田 山形 福島 茨城 栃木 群馬 埼玉 千葉 東京 神奈川 新潟 富山 石川 福井 山梨 長野 岐阜 静岡 愛知 三重 滋賀 京都 大阪 兵庫 奈良 和歌山 鳥取 島根 岡山 広島 山口 徳島 香川 愛媛 高知 福岡 佐賀 長崎 熊本 大分 宮崎 鹿児島 沖縄'.split()
import csv
age={}
for r in csv.reader(l for l in open('../../episodes/23_hatsutaiken/data/sagami2018_hatsutaiken_pref.csv') if l[0].isdigit()):
    n=r[1] if r[1] in ('北海道','京都府') else r[1][:-1]; n='京都' if n=='京都府' else n; age[str(NM.index(n)+1)]=float(r[2])
def col(k):
    a=age[str(int(k))]; t=max(0,min(1,(a-20.3)/0.68))  # 平均以下は生成り、遅いほど赤
    c0=(217,212,204); c1=(214,40,56)
    return '#%02x%02x%02x'%tuple(int(c0[i]+(c1[i]-c0[i])*t) for i in range(3))
ps=''.join(f'<path d="{d}" fill="{col(k)}" stroke="#0d0c10" stroke-width="1.2"/>' for k,d in JP.items())
sv2=f'<rect width="1280" height="720" fill="#101820"/><svg x="470" y="0" width="810" height="720" viewBox="390 250 330 293">{ps}</svg>'
for (x,y) in [(1010,430),(915,470)]:
    pass
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv2}</svg>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:60px;font-size:150px">初体験が</div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:230px;font-size:200px"><span class="r">遅い</span></div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:450px;font-size:170px">県は？</div>'
open('23b.html','w').write(html+'</body></html>')
