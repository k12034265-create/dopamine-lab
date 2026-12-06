import sys; sys.path.insert(0,'..')
from picto import front
HEAD='<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../base2.css"></head><body>'
# A：夜のベッドでスマホ（実写）＋「浮気率の罠」
html=HEAD+'<div class="bg" style="background-image:url(bg26.jpg);background-position:50% 40%;filter:brightness(.8)"></div><div class="bg" style="background:linear-gradient(90deg,rgba(0,0,0,.8) 0%,rgba(0,0,0,.5) 45%,rgba(0,0,0,0) 75%)"></div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:60px;font-size:130px">その</div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:190px;font-size:200px"><span class="r">浮気率</span></div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:410px;font-size:200px">の罠</div>'
open('26a.html','w').write(html+'</body></html>')
# B：同じ「浮気率」で 10% と 68%（比較）
sv='<rect width="1280" height="720" fill="#101622"/><rect x="640" width="640" height="720" fill="#2a1418"/>'
sv+=front(320,712,250,'#5fbf8f')+front(960,712,250,'#ff5a4e')
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="top:24px;font-size:112px">同じ「浮気率」？</div>'
html+='<div class="pill" style="left:150px;top:170px;background:#5fbf8f;color:#111">結婚中に浮気</div><div class="pill" style="left:760px;top:170px;background:#ff5a4e;color:#fff">パートナー以外と</div>'
html+='<div class="b" style="left:0;width:640px;top:250px;font-size:210px"><span class="y">10%</span></div>'
html+='<div class="b" style="left:640px;width:640px;top:250px;font-size:210px"><span class="r">68%</span></div>'
open('26b.html','w').write(html+'</body></html>')
