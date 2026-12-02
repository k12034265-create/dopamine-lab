import sys; sys.path.insert(0,'..')
from picto import person,_pt
HEAD='<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../base2.css"></head><body>'
sv='<defs><radialGradient id="bg" cx="50%" cy="85%" r="80%"><stop offset="0" stop-color="#1a2236"/><stop offset="1" stop-color="#06070b"/></radialGradient><radialGradient id="sc" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8fd0ff" stop-opacity=".35"/><stop offset="1" stop-color="#8fd0ff" stop-opacity="0"/></radialGradient></defs><rect width="1280" height="720" fill="url(#bg)"/>'
# 電車のつり革の棒
sv+='<path d="M0,372 H1280" stroke="#5a6170" stroke-width="10"/>'
H=300; Y=715
xs=[90,290,490,690,890,1090]
for i,x in enumerate(xs):
    sv+=f'<path d="M{x+40},372 v40" stroke="#5a6170" stroke-width="5"/><circle cx="{x+40}" cy="430" r="17" fill="none" stroke="#5a6170" stroke-width="6"/>'
for i,x in enumerate(xs):
    lean=16+(i%3)*4
    pose=dict(lean=lean,ua1=55,fa1=150,ua2=10,fa2=5,lt1=4,lt2=-4)
    col='#cfd3da' if i!=3 else '#e8e4dc'
    sv+=person(x,Y,H,col,pose=pose)
    # 手の位置（picto と同じ計算）
    hip=(x,Y-H*0.47); sh=_pt(hip[0],hip[1],180+lean,H*0.30)
    k=_pt(sh[0],sh[1],55,H*.17); e=_pt(k[0],k[1],150,H*.16)
    hx,hy=e
    sv+=f'<ellipse cx="{hx-6}" cy="{hy-4}" rx="46" ry="46" fill="url(#sc)"/>'
    sv+=f'<rect x="{hx-12}" y="{hy-30}" width="26" height="46" rx="5" fill="#b9e2ff" stroke="#1a1f2a" stroke-width="4" transform="rotate({-25} {hx} {hy})"/>'
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="top:22px;font-size:150px">ショートで</div>'
html+='<div class="b" style="top:178px;font-size:150px">脳は<span class="r">壊れる</span>？</div>'
html+='</body></html>'
open('21.html','w').write(html)
