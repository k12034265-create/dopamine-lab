import sys; sys.path.insert(0,'..')
from picto import front
HEAD='<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../base2.css"></head><body>'
# A：夜の街の男女（実写）＋「デート代 払えと言うのは誰？」
html=HEAD+'<div class="bg" style="background-image:url(bg27.jpg);background-position:75% 72%;filter:brightness(.85)"></div><div class="bg" style="background:linear-gradient(90deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.55) 42%,rgba(0,0,0,0) 70%)"></div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:50px;font-size:120px">デート代</div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:200px;font-size:150px">払えと</div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:370px;font-size:150px">言うのは<span class="r" style="font-size:190px">誰？</span></div>'
open('27a.html','w').write(html+'</body></html>')
# B：左右比較 男68%「多めに払う」 vs 女68%「半々がいい」
sv='<rect width="1280" height="720" fill="#13203a"/><rect x="640" width="640" height="720" fill="#3a1a2c"/>'
sv+=front(320,712,250,'#4f8fdc')+front(960,712,250,'#ec7aa4',skirt=True)
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="top:24px;font-size:112px">同じ<span class="y">68%</span>なのに</div>'
html+='<div class="pill" style="left:110px;top:175px;background:#4f8fdc;color:#fff">男「多めに払う」</div><div class="pill" style="left:775px;top:175px;background:#ec7aa4;color:#fff">女「半々がいい」</div>'
html+='<div class="b" style="left:0;width:640px;top:250px;font-size:210px"><span style="color:#bfe0ff">68%</span></div>'
html+='<div class="b" style="left:640px;width:640px;top:250px;font-size:210px"><span class="p">68%</span></div>'
open('27b.html','w').write(html+'</body></html>')
