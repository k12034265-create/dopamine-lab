import sys; sys.path.insert(0,'..')
from picto import front
HEAD='<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../base2.css"></head><body>'
# A：100人の列で1人だけ黄色（型③群衆）＋「普通の人 何人？」
sv='<rect width="1280" height="720" fill="#14192a"/>'
for k in range(60):
    r,c=divmod(k,15); x=110+c*76+ (38 if r%2 else 0); y=438+r*90
    col='#ffd23a' if k==37 else ('#4f8fdc' if (k*7)%3 else '#ec7aa4')
    op='1' if k==37 else '0.55'
    sv+=f'<g opacity="{op}">'+front(x,y,82,col,skirt=(col=='#ec7aa4'))+'</g>'
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="top:30px;font-size:150px">「<span class="y">普通</span>の人」</div>'
html+='<div class="b" style="top:200px;font-size:150px">何人いる？</div>'
open('25a.html','w').write(html+'</body></html>')
# B：平均と真ん中がずれた山（型②グラフ）＋「平均＝普通？」
import math
def cur(t):
    return 0 if t<=0 else min(1,(t/0.22)**1.6*math.exp(-1.6*(t/0.22-1)))
W,H,X0,Y0=1180,330,50,700
pts=' '.join(f'{X0+t/200*W:.1f},{Y0-cur(t/200)*H:.1f}' for t in range(201))
sv='<rect width="1280" height="720" fill="#101622"/>'
sv+=f'<polygon points="{X0},{Y0} {pts} {X0+W},{Y0}" fill="#8fb3c9"/>'
mx=X0+0.25*W; ax=X0+0.42*W
sv+=f'<rect x="{mx-5}" y="{Y0-H-20}" width="10" height="{H+20}" fill="#5fbf8f"/><rect x="{ax-5}" y="{Y0-H-20}" width="10" height="{H+20}" fill="#ff2d3a"/>'
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="top:24px;font-size:170px"><span class="r">平均</span>は普通？</div>'
html+=f'<div class="pill" style="left:{mx-170}px;top:300px;background:#5fbf8f;color:#111">真ん中</div><div class="pill" style="left:{ax-40}px;top:300px;background:#ff2d3a;color:#fff">平均</div>'
open('25b.html','w').write(html+'</body></html>')
