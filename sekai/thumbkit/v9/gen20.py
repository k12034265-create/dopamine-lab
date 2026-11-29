import sys; sys.path.insert(0,'..')
from picto import person, SIT
HEAD='<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../base2.css"></head><body>'
sv='<defs><radialGradient id="bg" cx="75%" cy="60%" r="80%"><stop offset="0" stop-color="#2a2414"/><stop offset="1" stop-color="#07070a"/></radialGradient></defs><rect width="1280" height="720" fill="url(#bg)"/>'
# 床
sv+='<rect x="0" y="640" width="1280" height="80" fill="#15141a"/><path d="M0,640 H1280" stroke="#3a3842" stroke-width="4"/>'
# 右：伸びるコインの山（積み立て）
import math
for i,h in enumerate([2,4,6,9,13,18,24]):
    x=760+i*68
    for k in range(h):
        y=630-k*20
        sv+=f'<ellipse cx="{x}" cy="{y}" rx="28" ry="9" fill="#c99a2e" stroke="#7a5a14" stroke-width="2"/>'
    sv+=f'<ellipse cx="{x}" cy="{630-(h-1)*20-2}" rx="28" ry="9" fill="#f0c656" stroke="#7a5a14" stroke-width="2"/>'
# 上向き矢印
sv+='<path d="M730,560 L1180,120" stroke="#3fd07a" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M1200,100 L1135,118 L1182,165 Z" fill="#3fd07a"/>'
sv+='<rect x="1010" y="560" width="150" height="56" rx="8" fill="#fff"/><text x="1085" y="600" fill="#111" font-size="38" font-weight="900" font-family="Noto Sans CJK JP" text-anchor="middle">NISA</text>'
# 左：床に座ってカップ麺の人
p=dict(SIT); p.update(ua1=40,fa1=80,ua2=35,fa2=75,lean=14)
sv+='<rect x="300" y="566" width="130" height="74" fill="#8a6a42" stroke="#4a361e" stroke-width="3"/><path d="M300,590 H430" stroke="#4a361e" stroke-width="2"/>'
sv+=person(380,640,330,'#e6e1d8',pose=p)
# カップ麺（手元）
cx,cy=505,505
sv+=f'<path d="M{cx-40},{cy} L{cx+40},{cy} L{cx+30},{cy+62} L{cx-30},{cy+62} Z" fill="#f4f1ea" stroke="#999" stroke-width="2"/><rect x="{cx-40}" y="{cy+14}" width="80" height="16" fill="#d8312e"/>'
for d in (-18,0,18):
    sv+=f'<path d="M{cx+d},{cy-10} q10,-18 0,-34 q-10,-16 0,-32" stroke="#bbb" stroke-width="4" fill="none" opacity=".6"/>'
# 空の財布
sv+='<rect x="180" y="590" width="110" height="48" rx="8" fill="#5a3a24" stroke="#2c1a0e" stroke-width="3"/><path d="M180,604 H290" stroke="#2c1a0e" stroke-width="3"/><text x="235" y="580" fill="#ff5a5a" font-size="30" font-weight="900" font-family="Noto Sans CJK JP" text-anchor="middle">0円</text>'
html=HEAD+f'<svg width="1280" height="720" style="position:absolute">{sv}</svg>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:28px;font-size:150px">NISAで</div>'
html+='<div class="b" style="left:40px;width:auto;text-align:left;top:185px;font-size:150px"><span class="r">貧乏</span>になる？</div></body></html>'
open('20.html','w').write(html)
