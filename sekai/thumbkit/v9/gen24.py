import sys; sys.path.insert(0,'..')
from picto import front
HEAD='<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../base2.css"></head><body>'
# A：実写（ひとりで食事するお年寄り）＋通帳＋問い（型①）
pb='''<div style="position:absolute;left:830px;top:300px;width:400px;height:280px;border-radius:16px;background:#ec7aa4;box-shadow:0 14px 0 rgba(0,0,0,.4);transform:rotate(-6deg)">
<div style="position:absolute;left:0;right:0;top:26px;height:7px;background:#d9b35a"></div>
<div style="position:absolute;left:30px;top:52px;font-family:'Noto Serif CJK JP';font-weight:900;font-size:50px;color:#fff3d6;letter-spacing:6px">普通預金通帳</div>
<div style="position:absolute;left:22px;right:22px;bottom:22px;height:86px;background:#fff;border-radius:10px;display:flex;align-items:center;justify-content:flex-end;padding-right:24px;gap:12px;font-family:'Noto Sans CJK JP';font-weight:900"><span style="font-size:30px;color:#777">残高</span><span style="font-size:66px;color:#ff2d3a">0円</span></div></div>'''
html=HEAD+'<div class="bg" style="background-image:url(bg24.jpg);background-position:60% 30%;filter:brightness(.85)"></div><div class="bg" style="background:linear-gradient(90deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.55) 45%,rgba(0,0,0,0) 75%)"></div>'+pb
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:70px;font-size:150px">老後の通帳</div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:250px;font-size:190px">何歳で</div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:450px;font-size:200px"><span class="r">0円</span>？</div>'
open('24a.html','w').write(html+'</body></html>')
# B：男女の比較（型③）
sv='<rect width="1280" height="720" fill="#101622"/><rect x="640" width="640" height="720" fill="#24121c"/>'
sv+=front(320,712,250,'#4f8fdc')+front(960,712,250,'#ec7aa4',skirt=True)
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="top:24px;font-size:120px">老後の年金</div>'
html+='<div class="pill" style="left:250px;top:180px;background:#4f8fdc;color:#fff">男性</div><div class="pill" style="left:890px;top:180px;background:#ec7aa4;color:#fff">女性</div>'
html+='<div class="b" style="left:0;width:640px;top:250px;font-size:190px"><span style="color:#8fc0ff">17万</span></div>'
html+='<div class="b" style="left:640px;width:640px;top:250px;font-size:190px"><span class="r">11万</span></div>'
open('24b.html','w').write(html+'</body></html>')
