"""絵の具を垂らして紙を折ると…（デカルコマニー・非ボール型）。
紙の右半分に絵の具がポタポタ落ちる → 左半分をパタンと折って押す → 開くと左右対称の絵（蝶）が出る。
これを2回（大きな色の滴→細かい模様の滴）繰り返し、最後に絵が完成する。0秒で絵の具がもう落ちている。
使い方: python gen/fold.py SEED 出力.mp4 [--dur 26] [--pic butterfly|ladybug|beetle|crab|owl]
  --pic owl: 1回目はオレンジの縦長のかたまりだけ→2回目に大きな黄色い目・耳の羽・くちばしが入って、フクロウになる。
  --pic crab: 1回目は赤い滴だけ（横長の赤い楕円）→2回目に大きなはさみ・目・脚が入って、カニになる。
  --pic beetle: 1回目は茶色い滴だけ（茶色い楕円）→2回目に角・頭・脚が入って、カブトムシになる。
  --pic ladybug: 1回目は赤い滴だけ（赤い丸い形）→2回目に黒い点・頭・脚が入って、てんとう虫になる。
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, colorsys
ARGS = sys.argv[1:]
DUR_ = 26.0
PIC = 'butterfly'
if '--pic' in ARGS:
    _i = ARGS.index('--pic'); PIC = ARGS[_i + 1]; del ARGS[_i:_i + 2]
if '--dur' in ARGS:
    _i = ARGS.index('--dur'); DUR_ = float(ARGS[_i + 1]); del ARGS[_i:_i + 2]
import lib
lib.DUR = DUR_; lib.NF = int(DUR_ * 60)
from lib import *
DUR = lib.DUR; NF = lib.NF

SEED = int(ARGS[0]) if len(ARGS) > 0 else 1
OUT = ARGS[1] if len(ARGS) > 1 else 'fold.mp4'
rng = np.random.default_rng(SEED)

PW, PH = 960, 1300
HW = PW // 2
CX, PY0 = W // 2, 400
PX0 = CX - HW
S = DUR / 26.0
# timeline (seconds)
R1_END, F1, P1, U1 = 7.2 * S, 8.2 * S, 8.8 * S, 9.8 * S       # drops until, folded at, press until, open at
R2_END, F2, P2, U2 = 17.6 * S, 18.6 * S, 19.2 * S, 20.4 * S
FALL = 0.32
XF = 24

# ---------------- target picture: butterfly, right half (x=0 is the fold) ----------------
yy, xx = np.mgrid[0:PH, 0:HW].astype(np.float32)
HUE = rng.uniform(0, 1)


def ell(cx, cy, ax, ay, ang):
    c, s = np.cos(np.radians(ang)), np.sin(np.radians(ang))
    dx, dy = xx - cx, yy - cy
    u = (dx * c + dy * s) / ax; v = (-dx * s + dy * c) / ay
    return u * u + v * v


if PIC == 'ladybug':
    # ladybug (right half; x=0 is the fold / the line between the two wings)
    HUE = rng.uniform(-0.015, 0.03) % 1
    shell_e = ell(0, 760, 395, 470, 0)
    wing = shell_e < 1
    wing_u8 = wing.astype(np.uint8)
    dist = cv2.distanceTransform(wing_u8, cv2.DIST_L2, 5)
    rr_ = np.clip(np.hypot((xx - 150) / 395, (yy - 600) / 470), 0, 1.3)
    tgt = np.zeros((PH, HW, 3), np.float32)
    for c_ in range(3):
        pass
    hsv_r = np.array(colorsys.hsv_to_rgb(HUE, 0.92, 1.0), np.float32)
    hsv_d = np.array(colorsys.hsv_to_rgb((HUE + 0.985) % 1, 0.95, 0.72), np.float32)
    kk = np.clip(rr_, 0, 1)[..., None]
    tgt[:] = hsv_r * (1 - kk) + hsv_d * kk
    basecol = tgt.copy()
    BLK = (0.07, 0.05, 0.08)
    LSP = [(175, 545, 72), (300, 800, 82), (150, 1040, 68), (0, 760, 0)]
    spot_mask = np.zeros((PH, HW), bool)
    for sx, sy, sr in LSP[:3]:
        spot_mask |= np.hypot(xx - sx, yy - sy) < sr
    crease = wing & (xx < 9)
    head = (ell(0, 300, 195, 140, 0) < 1) & ~wing
    eyes_m = (np.hypot(xx - 100, yy - 262) < 30) & head
    ant = np.zeros((PH, HW), bool)
    for tt in np.linspace(0, 1, 120):
        ax_, ay_ = 40 + 130 * tt, 185 - 120 * tt - 30 * np.sin(tt * 3.1)
        ant |= np.hypot(xx - ax_, yy - ay_) < 5
    ant |= np.hypot(xx - 170, yy - 65) < 14
    legs = np.zeros((PH, HW), bool)
    LEG = [((300, 470), (445, 400)), ((385, 740), (468, 790)), ((330, 1060), (450, 1150))]
    for (x0_, y0_), (x1_, y1_) in LEG:
        for tt in np.linspace(0, 1, 80):
            legs |= np.hypot(xx - (x0_ + (x1_ - x0_) * tt), yy - (y0_ + (y1_ - y0_) * tt)) < 9
    legs &= ~wing
    tgt[spot_mask | crease | head | ant | legs] = BLK
    tgt[eyes_m] = (1, 1, 0.95)
    # glossy highlight on the shell
    hl = (ell(170, 520, 110, 60, -30) < 1) & wing & ~spot_mask
    tgt[hl] = tgt[hl] * 0.6 + 0.4
    fullmask = wing | head | ant | legs
    band = np.zeros((PH, HW), bool); spots = []; ex, ey = 0, 0

elif PIC == 'beetle':
    # カブトムシ (right half; x=0 is the fold). 1回目は茶色い滴だけ（茶色い楕円）→2回目に角・頭・脚が入る
    wing = ell(0, 860, 300, 370, 0) < 1
    wing_u8 = wing.astype(np.uint8)
    dist = cv2.distanceTransform(wing_u8, cv2.DIST_L2, 5)
    rr_ = np.clip(np.hypot((xx - 120) / 300, (yy - 760) / 370), 0, 1.3)
    c_in = np.array(colorsys.hsv_to_rgb(0.055, 0.85, 0.62), np.float32)
    c_out = np.array(colorsys.hsv_to_rgb(0.03, 0.9, 0.30), np.float32)
    kk = np.clip(rr_, 0, 1)[..., None]
    tgt = np.zeros((PH, HW, 3), np.float32)
    tgt[:] = c_in * (1 - kk) + c_out * kk
    basecol = tgt.copy()
    BLK = (0.10, 0.05, 0.03)
    crease = wing & (xx < 8)
    prono = (ell(0, 420, 235, 125, 0) < 1) & ~wing
    head = (ell(0, 270, 105, 70, 0) < 1) & ~wing & ~prono
    horn = np.zeros((PH, HW), bool)
    HORN = []
    for tt in np.linspace(0, 1, 160):
        hx, hy = 0, 300 - 250 * tt
        HORN.append((hx, hy, 46 - 22 * tt)); horn |= np.hypot(xx - hx, yy - hy) < 46 - 22 * tt
    for tt in np.linspace(0, 1, 80):   # 先が二股に分かれる
        hx, hy = 10 + 95 * tt, 70 - 55 * tt
        horn |= np.hypot(xx - hx, yy - hy) < 22 - 9 * tt
    horn2 = np.zeros((PH, HW), bool)
    for tt in np.linspace(0, 1, 60):
        hx, hy = 4 + 6 * tt, 360 - 80 * tt
        horn2 |= np.hypot(xx - hx, yy - hy) < 20 - 10 * tt
    legs = np.zeros((PH, HW), bool)
    LEG = [((190, 470), (330, 380), (440, 300)), ((270, 640), (400, 700), (450, 820)), ((240, 1000), (380, 1120), (420, 1270))]
    for pts_ in LEG:
        for (x0_, y0_), (x1_, y1_) in zip(pts_[:-1], pts_[1:]):
            for tt in np.linspace(0, 1, 80):
                legs |= np.hypot(xx - (x0_ + (x1_ - x0_) * tt), yy - (y0_ + (y1_ - y0_) * tt)) < 11
    legs &= ~wing
    dark = prono | head | horn | horn2 | legs | crease
    tgt[dark] = BLK
    tgt[prono | horn] = (0.22, 0.10, 0.05)
    hl = (ell(170, 640, 26, 90, 12) < 1) & wing
    tgt[hl] = tgt[hl] * 0.75 + 0.25
    hl2 = (ell(120, 400, 40, 14, -15) < 1) & prono
    tgt[hl2] = tgt[hl2] * 0.8 + 0.2
    fullmask = wing | dark
    band = np.zeros((PH, HW), bool); spots = []; ex, ey = 0, 0

elif PIC == 'crab':
    # カニ (right half; x=0 is the fold). 1回目は赤い横長の甲羅だけ→2回目に大きなはさみ・目・脚が入る
    wing = ell(0, 780, 330, 225, 0) < 1
    wing_u8 = wing.astype(np.uint8)
    dist = cv2.distanceTransform(wing_u8, cv2.DIST_L2, 5)
    rr_ = np.clip(np.hypot((xx - 90) / 330, (yy - 720) / 225), 0, 1.3)
    c_in = np.array(colorsys.hsv_to_rgb(0.035, 0.85, 1.0), np.float32)
    c_out = np.array(colorsys.hsv_to_rgb(0.0, 0.92, 0.70), np.float32)
    kk = np.clip(rr_, 0, 1)[..., None]
    tgt = np.zeros((PH, HW, 3), np.float32)
    tgt[:] = c_in * (1 - kk) + c_out * kk
    basecol = tgt.copy()
    BLK = (0.08, 0.04, 0.05)
    CLW = (0.80, 0.10, 0.07)
    def seg(a, b, r0, r1=None):
        m = np.zeros((PH, HW), bool); r1 = r0 if r1 is None else r1
        for tt in np.linspace(0, 1, 90):
            m |= np.hypot(xx - (a[0] + (b[0] - a[0]) * tt), yy - (a[1] + (b[1] - a[1]) * tt)) < r0 + (r1 - r0) * tt
        return m
    ARM = [(230, 640), (330, 520), (345, 430)]
    arm = seg(ARM[0], ARM[1], 34, 30) | seg(ARM[1], ARM[2], 30, 34)
    palm = ell(345, 330, 100, 125, 8) < 1
    notch = (np.abs(xx - 335) < 12 + (290 - yy) * 0.55) & (yy < 290)
    claw = (palm & ~notch) | arm
    tips = claw & (yy < 250)
    crease = wing & (xx < 7)
    stalk = seg((40, 600), (75, 470), 12, 10)
    eyeb = np.hypot(xx - 78, yy - 450) < 30
    eyeh = np.hypot(xx - 68, yy - 440) < 9
    legs = np.zeros((PH, HW), bool)
    LEG = [((290, 800), (410, 790), (465, 900)), ((270, 880), (380, 930), (420, 1060)),
           ((220, 940), (310, 1030), (330, 1170))]
    for pts_ in LEG:
        legs |= seg(pts_[0], pts_[1], 18, 15) | seg(pts_[1], pts_[2], 15, 7)
    legs &= ~wing
    claw &= ~wing
    tgt[claw | legs] = CLW
    tgt[tips] = (0.30, 0.06, 0.05)
    tgt[stalk & ~wing] = CLW
    tgt[crease] = c_out * 0.7
    tgt[eyeb] = BLK
    tgt[eyeh] = (1, 1, 0.95)
    for sx, sy, sr in ((140, 690, 22), (230, 760, 16), (90, 830, 14)):
        m = (np.hypot(xx - sx, yy - sy) < sr) & wing
        tgt[m] = tgt[m] * 0.55 + 0.45
    hl = (np.hypot(xx - 340, yy - 300) < 20) & claw
    tgt[hl] = tgt[hl] * 0.6 + 0.4
    fullmask = wing | claw | legs | stalk | eyeb
    band = np.zeros((PH, HW), bool); spots = []; ex, ey = 0, 0

elif PIC == 'owl':
    # フクロウ (right half; x=0 is the fold). 1回目はオレンジの縦長のかたまり→2回目に大きな目・耳の羽・くちばし
    wing = ell(0, 800, 320, 430, 0) < 1
    wing_u8 = wing.astype(np.uint8)
    dist = cv2.distanceTransform(wing_u8, cv2.DIST_L2, 5)
    rr_ = np.clip(np.hypot((xx - 60) / 320, (yy - 760) / 430), 0, 1.3)
    c_in = np.array(colorsys.hsv_to_rgb(0.085, 0.80, 1.0), np.float32)
    c_out = np.array(colorsys.hsv_to_rgb(0.055, 0.88, 0.62), np.float32)
    kk = np.clip(rr_, 0, 1)[..., None]
    tgt = np.zeros((PH, HW, 3), np.float32)
    tgt[:] = c_in * (1 - kk) + c_out * kk
    basecol = tgt.copy()
    BLK = (0.07, 0.05, 0.06)
    DBR = (0.36, 0.17, 0.07)
    YEL = (1.0, 0.86, 0.10)
    CRM = (1.0, 0.93, 0.74)
    def seg(a, b, r0, r1=None):
        m = np.zeros((PH, HW), bool); r1 = r0 if r1 is None else r1
        for tt in np.linspace(0, 1, 90):
            m |= np.hypot(xx - (a[0] + (b[0] - a[0]) * tt), yy - (a[1] + (b[1] - a[1]) * tt)) < r0 + (r1 - r0) * tt
        return m
    EX, EY = 150, 580
    disc = (ell(130, 590, 215, 185, 0) < 1) & wing
    eyeo = np.hypot(xx - EX, yy - EY) < 118
    eyep = np.hypot(xx - EX, yy - EY) < 60
    eyeh = np.hypot(xx - EX + 20, yy - EY + 22) < 18
    ring = (np.hypot(xx - EX, yy - EY) < 132) & ~eyeo
    TUFT = [(150, 430), (250, 330), (330, 215)]
    tuft = seg(TUFT[0], TUFT[1], 62, 42) | seg(TUFT[1], TUFT[2], 42, 8)
    beak = (yy > 690) & (yy < 800) & (xx < 46 - (yy - 690) * 0.42)
    crease = wing & (xx < 6)
    edge = wing & (dist < 46) & (yy > 640)
    chev = np.zeros((PH, HW), bool)
    for cx_, cy_ in ((70, 930), (190, 960), (110, 1060), (240, 1070), (60, 1150), (170, 1160)):
        chev |= seg((cx_ - 30, cy_ - 16), (cx_, cy_), 8) | seg((cx_, cy_), (cx_ + 30, cy_ - 16), 8)
    chev &= wing & ~edge
    feet = np.zeros((PH, HW), bool)
    for a_, b_ in (((90, 1200), (60, 1285)), ((90, 1200), (120, 1288)), ((90, 1200), (170, 1270))):
        feet |= seg(a_, b_, 13, 9)
    feet &= ~wing
    tgt[disc] = tgt[disc] * 0.35 + np.array(CRM, np.float32) * 0.65
    tgt[edge | tuft] = DBR
    tgt[chev] = DBR
    tgt[ring] = DBR
    tgt[eyeo] = YEL
    tgt[eyep] = BLK
    tgt[eyeh] = (1, 1, 0.97)
    tgt[beak] = (0.95, 0.55, 0.08)
    tgt[crease & ~disc & ~beak] = c_out * 0.8
    tgt[feet] = (0.98, 0.70, 0.12)
    fullmask = wing | tuft | feet
    band = np.zeros((PH, HW), bool); spots = []; ex, ey = 0, 0


else:
    up = ell(215, 470, 250, 215, -28)
    lo = ell(165, 840, 165, 200, 22)
    wing = ((up < 1) | (lo < 1)) & (xx > 18)
    wing_u8 = wing.astype(np.uint8)
    dist = cv2.distanceTransform(wing_u8, cv2.DIST_L2, 5)
    tgt = np.zeros((PH, HW, 3), np.float32)
    r_in = np.clip(np.hypot(xx, yy - 640) / 520, 0, 1)
    base_up = np.stack([np.array(colorsys.hsv_to_rgb((HUE + 0.12 * k) % 1, 0.85, 1.0)) for k in np.linspace(0, 1, 32)])
    base_lo = np.stack([np.array(colorsys.hsv_to_rgb((HUE + 0.45 + 0.12 * k) % 1, 0.8, 0.95)) for k in np.linspace(0, 1, 32)])
    ki = np.clip((r_in * 31).astype(int), 0, 31)
    in_up = (up < 1)
    tgt[:] = np.where(in_up[..., None], base_up[ki], base_lo[ki])
    basecol = tgt.copy()
    band = wing & (dist < 34)
    tgt[band] = (0.07, 0.05, 0.08)
    # white spots in the band
    spots = []
    for k in range(9):
        a = np.radians(-80 + k * 20)
        spots.append((215 + 250 * 0.93 * np.cos(a - np.radians(28)), 470 + 215 * 0.93 * np.sin(a - np.radians(28))))
    spot_mask = np.zeros((PH, HW), bool)
    for sx, sy in spots:
        m = np.hypot(xx - sx, yy - sy) < 11
        m &= band
        spot_mask |= m
    tgt[spot_mask] = (1, 1, 0.95)
    # eye spot on the lower wing
    ex, ey = 190, 880
    de = np.hypot(xx - ex, yy - ey)
    tgt[(de < 58) & wing] = (1.0, 0.85, 0.2)
    tgt[(de < 34) & wing] = (0.07, 0.05, 0.08)
    tgt[(de < 12) & wing] = (1, 1, 1)
    # veins
    for a in (-60, -35, -10, 15, 45, 75):
        ra = np.radians(a)
        d = np.abs((xx - 20) * np.sin(ra) - (yy - 650) * np.cos(ra))
        along = (xx - 20) * np.cos(ra) + (yy - 650) * np.sin(ra)
        tgt[(d < 3.5) & (along > 40) & wing & (dist > 20)] *= 0.45
    # body + head + antenna
    body = ((xx < 22) & (np.abs(yy - 680) < 300) & ((xx / 22) ** 2 + ((yy - 680) / 300) ** 2 < 1)) | (np.hypot(xx, yy - 345) < 34)
    ant = np.zeros((PH, HW), bool)
    for tt in np.linspace(0, 1, 120):
        ax_, ay_ = 10 + 150 * tt, 320 - 210 * tt - 40 * np.sin(tt * 3.1)
        ant |= np.hypot(xx - ax_, yy - ay_) < 4.5
    ant |= np.hypot(xx - 160, yy - 110 + 40 * np.sin(3.1)) < 13
    fullmask = wing | body | ant
    tgt[body | ant] = (0.12, 0.09, 0.1)




def noise(seed, scale, octaves=3):
    r = np.random.default_rng(seed)
    out = np.zeros((PH, HW), np.float32)
    for o in range(octaves):
        s = scale / 2 ** o
        sm = r.normal(0, 1, (int(PH / s) + 2, int(HW / s) + 2)).astype(np.float32)
        out += cv2.resize(sm, (HW, PH), interpolation=cv2.INTER_CUBIC) * 0.5 ** o
    return out / 1.75


N1, N2, N3 = noise(SEED + 1, 60), noise(SEED + 2, 18), noise(SEED + 3, 140)

# ---------------- drops ----------------
drops = []   # (t_land, x, y, R, color RGB, round)
cand = np.argwhere(wing & (dist > 40))
pts = [cand[rng.integers(len(cand))]]
dd = np.hypot(*(cand - pts[0]).T)
for _ in range(13):
    i = int(np.argmax(dd)); pts.append(cand[i]); dd = np.minimum(dd, np.hypot(*(cand - cand[i]).T))
pts = [pts[i] for i in rng.permutation(len(pts))]
n1 = len(pts)
for i, (py, px) in enumerate(pts):
    tl = -2.4 + (R1_END - 0.4 + 2.4) * (i / (n1 - 1)) ** 0.8   # ~4 drops already landed at 0s
    drops.append((tl, float(px), float(py), float(rng.uniform(78, 112)), basecol[py, px], 1))
if PIC == 'ladybug':
    d2 = []
    for sx, sy, sr in LSP[:3]:
        d2.append((sx, sy, sr * 0.85, BLK))
        for k in range(2):
            a_ = rng.uniform(0, 6.28); d2.append((sx + 0.35 * sr * np.cos(a_), sy + 0.35 * sr * np.sin(a_), sr * 0.45, BLK))
    for yb in np.linspace(330, 1200, 7):
        d2.append((4, yb, 16, BLK))
    for k in range(6):
        hc = np.argwhere(head & ~eyes_m); py, px = hc[rng.integers(len(hc))]; d2.append((px, py, rng.uniform(40, 60), BLK))
    for (x0_, y0_), (x1_, y1_) in LEG:
        for tt in (0.45, 0.9):
            d2.append((x0_ + (x1_ - x0_) * tt, y0_ + (y1_ - y0_) * tt, 11, BLK))
    for tt in np.linspace(0.2, 1, 4):
        d2.append((40 + 130 * tt, 185 - 120 * tt - 30 * np.sin(tt * 3.1), 9, BLK))
    eye = [len(d2)]
    d2.append((100, 262, 28, (1, 1, 0.95)))
    seq = [i for i in rng.permutation(len(d2)) if i not in eye] + eye
elif PIC == 'beetle':
    d2 = []
    PBR = (0.22, 0.10, 0.05)
    for k in range(7):
        pc = np.argwhere(prono); py, px = pc[rng.integers(len(pc))]; d2.append((px, py, rng.uniform(50, 75), PBR))
    for k in range(3):
        hc = np.argwhere(head); py, px = hc[rng.integers(len(hc))]; d2.append((px, py, rng.uniform(35, 50), BLK))
    for hx, hy, hr in HORN[::20]:
        d2.append((hx, hy, hr * 1.0, PBR))
    for tt in (0.3, 0.65, 1.0):
        d2.append((10 + 95 * tt, 70 - 55 * tt, 20 - 8 * tt, PBR))
    for tt in (0.2, 0.8):
        d2.append((6, 360 - 80 * tt, 16, BLK))
    for pts_ in LEG:
        for (x0_, y0_), (x1_, y1_) in zip(pts_[:-1], pts_[1:]):
            for tt in (0.5, 1.0):
                d2.append((x0_ + (x1_ - x0_) * tt, y0_ + (y1_ - y0_) * tt, 13, BLK))
    for yb in np.linspace(520, 1200, 6):
        d2.append((4, yb, 14, BLK))
    hi = list(range(len(d2) - 0, len(d2)))
    seq = list(rng.permutation(len(d2)))
elif PIC == 'crab':
    d2 = []
    for (ax_, ay_), (bx_, by_) in zip(ARM[:-1], ARM[1:]):
        for tt in (0.3, 0.75, 1.0):
            d2.append((ax_ + (bx_ - ax_) * tt, ay_ + (by_ - ay_) * tt, 30, CLW))
    for k in range(8):
        pc = np.argwhere(palm & ~notch); py, px = pc[rng.integers(len(pc))]; d2.append((px, py, rng.uniform(45, 65), CLW))
    for tt in (0.4, 1.0):
        d2.append((40 + 35 * tt, 600 - 130 * tt, 12, CLW))
    for pts_ in LEG:
        for (x0_, y0_), (x1_, y1_) in zip(pts_[:-1], pts_[1:]):
            for tt in (0.5, 1.0):
                d2.append((x0_ + (x1_ - x0_) * tt, y0_ + (y1_ - y0_) * tt, 15, CLW))
    eye = [len(d2), len(d2) + 1]
    d2.append((78, 450, 28, BLK)); d2.append((68, 440, 9, (1, 1, 0.95)))
    seq = [i for i in rng.permutation(len(d2)) if i not in eye] + eye
elif PIC == 'owl':
    d2 = []
    for (ax_, ay_), (bx_, by_) in zip(TUFT[:-1], TUFT[1:]):
        for tt in (0.3, 0.7, 1.0):
            d2.append((ax_ + (bx_ - ax_) * tt, ay_ + (by_ - ay_) * tt, 50 - 30 * tt * (by_ < 300), DBR))
    for k in range(6):
        ec = np.argwhere(edge); py, px = ec[rng.integers(len(ec))]; d2.append((px, py, rng.uniform(30, 44), DBR))
    for cx_, cy_ in ((70, 930), (190, 960), (110, 1060), (240, 1070), (60, 1150), (170, 1160)):
        d2.append((cx_, cy_ - 8, 22, DBR))
    for k in range(4):
        dc = np.argwhere(disc & ~eyeo & ~ring); py, px = dc[rng.integers(len(dc))]; d2.append((px, py, rng.uniform(40, 55), CRM))
    d2.append((20, 730, 30, (0.95, 0.55, 0.08)))
    d2.append((90, 1240, 22, (0.98, 0.70, 0.12)))
    eye = [len(d2), len(d2) + 1, len(d2) + 2]
    d2.append((EX, EY, 112, YEL)); d2.append((EX, EY, 58, BLK)); d2.append((EX - 20, EY - 22, 17, (1, 1, 0.97)))
    seq = [i for i in rng.permutation(len(d2)) if i not in eye]
    seq = seq[:len(seq) * 2 // 3] + eye + seq[len(seq) * 2 // 3:]
else:
    d2 = []
    bc = np.argwhere(band & ~spot_mask)
    for k in range(26):
        py, px = bc[rng.integers(len(bc))]; d2.append((px, py, rng.uniform(16, 26), (0.07, 0.05, 0.08)))
    d2.append((ex, ey, 52, (1.0, 0.85, 0.2))); d2.append((ex, ey, 30, (0.07, 0.05, 0.08)))
    for sx, sy in spots[::2]:
        d2.append((sx, sy, 12, (1, 1, 0.95)))
    for yb in np.linspace(400, 950, 6):
        d2.append((6, yb, 22, (0.12, 0.09, 0.1)))
    d2.append((4, 345, 32, (0.12, 0.09, 0.1)))
    for tt in np.linspace(0.2, 1, 5):
        d2.append((10 + 150 * tt, 320 - 210 * tt - 40 * np.sin(tt * 3.1), 9, (0.12, 0.09, 0.1)))
    order = rng.permutation(len(d2))
    eye = [26, 27]   # yellow then black: keep this order
    seq = [i for i in order if i not in eye]
    seq = seq[:len(seq) // 2] + eye + seq[len(seq) // 2:]
for j, i in enumerate(seq):
    px, py, R, c = d2[i]
    tl = U1 + 0.6 + (R2_END - U1 - 1.0) * (j / (len(seq) - 1)) ** 0.85
    drops.append((tl, float(px), float(py), float(R), np.array(c, np.float32), 2))
drops.sort(key=lambda d: d[0])


def blob(x, y, R, ph, k):
    x0, x1 = int(max(0, x - R * 1.4)), int(min(HW, x + R * 1.4 + 1))
    y0, y1 = int(max(0, y - R * 1.4)), int(min(PH, y + R * 1.4 + 1))
    if x0 >= x1 or y0 >= y1:
        return None
    sx, sy = xx[y0:y1, x0:x1], yy[y0:y1, x0:x1]
    ang = np.arctan2(sy - y, sx - x)
    rr = R * (1 + 0.10 * np.sin(k * ang + ph) + 0.06 * np.sin((k + 3) * ang + 2 * ph))
    d = np.hypot(sx - x, sy - y) / np.maximum(rr, 1)
    a = np.clip((1 - d) * R * 0.35, 0, 1)
    return (y0, y1, x0, x1), a


def paint(C, A, drop, prog):
    tl, x, y, R, c, rd = drop
    ph = (x * 7 + y * 3) % 6.28
    b = blob(x, y, R * (0.25 + 0.75 * prog), ph, 5 + int(x) % 3)
    if b is None:
        return
    (y0, y1, x0, x1), a = b
    C[y0:y1, x0:x1] = C[y0:y1, x0:x1] * (1 - a[..., None]) + np.asarray(c, np.float32) * a[..., None]
    A[y0:y1, x0:x1] = np.maximum(A[y0:y1, x0:x1], a)


def spread(C, A, amount):
    """pressing spreads paint: blur colour where paint is, grow alpha with veiny noise edge"""
    Ab = cv2.GaussianBlur(A, (0, 0), amount)
    Cb = cv2.GaussianBlur(C * A[..., None], (0, 0), amount * 0.6) / np.maximum(cv2.GaussianBlur(A, (0, 0), amount * 0.6), 1e-3)[..., None]
    A2 = np.clip((Ab + 0.18 * N2 * (Ab > 0.05) - 0.25) * 4, 0, 1)   # no specks on bare paper
    A2 = np.maximum(A2, A)
    C2 = np.where((A > 0.5)[..., None], C, Cb)
    return np.clip(C2, 0, 1), A2


# precompute paint state per round
C0 = np.zeros((PH, HW, 3), np.float32); A0 = np.zeros((PH, HW), np.float32)
CR, AR = C0.copy(), A0.copy()           # right half wet paint (baked drops)
baked = set()


def bake_until(t):
    for i, d in enumerate(drops):
        if i not in baked and d[0] + 0.35 <= t:
            paint(CR, AR, d, 1.0); baked.add(i)


bake_until(U1 - 0.01)
C1, A1 = spread(CR, AR, 10)
# final picture: pressed twice -> paint fills the picture, edges organic
bake_until(R2_END + 1)
C2s, A2s = spread(CR, AR, 8)
warp_x = (xx + N1 * 10).astype(np.float32); warp_y = (yy + N3 * 10).astype(np.float32)
fm = cv2.remap(fullmask.astype(np.float32), warp_x, warp_y, cv2.INTER_LINEAR)
fm = np.clip((cv2.GaussianBlur(fm, (0, 0), 2) - 0.5) * 3 + 0.5, 0, 1)
tw = cv2.remap(tgt, warp_x, warp_y, cv2.INTER_LINEAR)
tw = tw * (1 + 0.08 * N2[..., None]) * (1 + 0.05 * N1[..., None])
AF = np.maximum(fm, A2s * 0.85)
CF = np.where((fm > 0.05)[..., None], tw * 0.8 + C2s * 0.2 * (A2s[..., None] > 0.3) + tw * 0.2 * (A2s[..., None] <= 0.3), C2s)
CF = np.clip(CF, 0, 1)
# reset for rendering
CR[:], AR[:] = 0, 0
baked.clear()

# ---------------- paper rendering ----------------
paper = np.ones((PH, HW, 3), np.float32) * np.array([0.95, 0.93, 0.88], np.float32)
paper *= (1 + 0.015 * N2[..., None])
back = paper * 0.82


def wet(C, A):
    """composite paint on paper with a glossy wet highlight"""
    Ab = cv2.GaussianBlur(A, (0, 0), 3)
    gx = cv2.Sobel(Ab, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(Ab, cv2.CV_32F, 0, 1, ksize=3)
    sh = np.clip(-(gx + gy) * 0.9, -0.25, 0.35)
    img = paper * (1 - A[..., None]) + C * A[..., None]
    img = img + (sh * A)[..., None] * 0.6
    return np.clip(img, 0, 1)


def to_bgr(rgb):
    return (rgb[..., ::-1] * 255).astype(np.uint8)


bg = make_bg(1000, (30, 22, 36))


def state(t):
    """returns (left_half_rgb or None, right_half_rgb, flap) flap=(theta, image_front, image_back)"""
    bake_until(t)
    if t < U1:
        Cc, Ac = CR.copy(), AR.copy()
        for i, d in enumerate(drops):
            if i not in baked and d[0] <= t < d[0] + 0.35:
                paint(Cc, Ac, d, 1 - np.exp(-(t - d[0]) / 0.07))
        right = wet(Cc, Ac); left = paper; leftimg = None
        if t >= R1_END:
            leftimg = paper
    if R1_END <= t < U1:
        th = np.pi * min(1, max(0, (t - R1_END) / (F1 - R1_END)) ** 1.6) if t < P1 else np.pi * (1 - min(1, (t - P1) / (U1 - P1)) ** 0.7)
        front = paper if t < P1 else wet(C1[:, ::-1], A1[:, ::-1])
        return paper, right if t < P1 else wet(C1, A1), (th, front)
    if t < U1:
        return paper, right, None
    # round 2
    if t < R2_END + 0.4:
        Cc, Ac = C1.copy(), A1.copy()
        for i, d in enumerate(drops):
            if d[5] == 2 and d[0] <= t:
                paint(Cc, Ac, d, min(1, 1 - np.exp(-(t - d[0]) / 0.07)))
        return wet(C1[:, ::-1], A1[:, ::-1]), wet(Cc, Ac), None
    if t < U2:
        Cc, Ac = C1.copy(), A1.copy()
        for d in drops:
            if d[5] == 2:
                paint(Cc, Ac, d, 1)
        th = np.pi * min(1, max(0, (t - R2_END - 0.4) / (F2 - R2_END - 0.4)) ** 1.6) if t < P2 else np.pi * (1 - min(1, (t - P2) / (U2 - P2)) ** 0.7)
        front = wet(C1[:, ::-1], A1[:, ::-1]) if t < P2 else wet(CF[:, ::-1], AF[:, ::-1])
        return None, wet(Cc, Ac) if t < P2 else wet(CF, AF), (th, front)
    return wet(CF[:, ::-1], AF[:, ::-1]), wet(CF, AF), None


def render(t):
    left, right, flap = state(t)
    img = bg.copy()
    # shadow under paper
    cv2.rectangle(img, (PX0 + 14, PY0 + 20), (PX0 + PW + 14, PY0 + PH + 20), (8, 6, 10), -1)
    img[PY0:PY0 + PH, CX:CX + HW] = to_bgr(right)
    if flap is None:
        img[PY0:PY0 + PH, PX0:CX] = to_bgr(left)
    else:
        th, front = flap
        w = int(round(HW * abs(np.cos(th))))
        if th < np.pi / 2:
            if w > 1:
                sq = cv2.resize(to_bgr(front), (w, PH), interpolation=cv2.INTER_AREA)
                shade = 0.75 + 0.25 * np.cos(th)
                img[PY0:PY0 + PH, CX - w:CX] = (sq * shade).astype(np.uint8)
        else:
            # right half gets darker as the flap closes over it
            if w > 1:
                sq = cv2.resize(to_bgr(back), (w, PH), interpolation=cv2.INTER_AREA)
                shade = 0.8 + 0.2 * abs(np.cos(th))
                img[PY0:PY0 + PH, CX:CX + w] = (sq * shade).astype(np.uint8)
                cv2.line(img, (CX + w, PY0), (CX + w, PY0 + PH), (40, 40, 40), 2)
    # fold crease
    cv2.line(img, (CX, PY0), (CX, PY0 + PH), (150, 150, 160), 1)
    # falling drops
    for d in drops:
        if d[0] - FALL <= t < d[0]:
            k = (t - (d[0] - FALL)) / FALL
            sx, sy = CX + int(d[1]), PY0 + int(d[2])
            y = int(sy - (1 - k * k) * 700)
            r = max(6, int(d[3] * 0.22))
            col = tuple(int(v * 255) for v in np.asarray(d[4])[::-1])
            cv2.ellipse(img, (sx, y), (r, int(r * 1.35)), 0, 0, 360, col, -1, cv2.LINE_AA)
            cv2.circle(img, (sx - r // 3, y - r // 3), max(2, r // 4), (255, 255, 255), -1, cv2.LINE_AA)
    return img


# ---------------- audio ----------------
au = Audio(SEED + 5)
from scipy.signal import butter, lfilter


def plop(R):
    tt = np.arange(int(0.14 * SR)) / SR
    f0 = 900 - R * 4
    s = np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-tt * 28) + 160) / SR) * np.exp(-tt * 30)
    return s


bb, ab = butter(2, [300 / (SR / 2), 3000 / (SR / 2)], 'band')


def whoosh(d=0.9):
    tt = np.arange(int(d * SR)) / SR
    return lfilter(bb, ab, au.rng.normal(0, 1, len(tt))) * np.sin(np.pi * tt / d) ** 2 * 0.5


PENT = [0, 2, 4, 7, 9]
for d in drops:
    if d[0] >= 0:
        au.add(plop(d[3]), d[0], 0.5 + (d[1] / HW) * 0.4, 0.5 if d[5] == 1 else 0.3)
for (r0, fo, pr, un, big) in ((R1_END, F1, P1, U1, False), (R2_END + 0.4, F2, P2, U2, True)):
    au.add(whoosh(fo - r0 + 0.2), r0, 0.35, 0.8)
    au.add(au.kick, fo, 0.5, 1.6)
    au.add(whoosh(un - pr + 0.2), pr, 0.65, 0.7)
    if big:
        au.riser(un, 2.5, 0.5)
        au.add(au.smash(2), un, 0.5, 0.75)
        for j, m in enumerate((1, 1.25, 1.5, 2)):
            au.add(au.pluck(392 * m, decay=1.5, dur=3), un + 0.1 + 0.07 * j, 0.5, 0.28)
    else:
        for j in range(6):
            au.add(au.pluck(523 * 2 ** (PENT[j % 5] / 12 + j // 5), decay=8, dur=0.6), un + 0.06 * j, 0.3 + 0.08 * j, 0.25)
au.beat(96, lambda t: 0.25 if t < U1 else (0.5 if t < U2 else 0.6), 0.0, DUR - 0.2)
n = int(DUR * SR)
outw = np.tanh(np.stack([au.L[:n], au.R[:n]], 1) * 1.2) * 0.9
fd = int(0.4 * SR); outw[-fd:] *= np.linspace(1, 0.3, fd)[:, None]
from scipy.io import wavfile
wavfile.write(OUT + '.wav', SR, (outw * 32767).astype(np.int16))

# ---------------- video ----------------
enc = Enc(OUT + '.v.mp4')
first_img = None
for f in range(NF):
    t = f / FPS
    img = render(t)
    if t >= U2:
        z = 1 + 0.05 * min(1, (t - U2) / 4)
        M = cv2.getRotationMatrix2D((CX, PY0 + PH / 2), 0, z)
        img = cv2.warpAffine(img, M, (W, H), borderMode=cv2.BORDER_REPLICATE)
        if t - U2 < 0.6:
            img = cv2.addWeighted(img, 1, np.full_like(img, 255), 0.35 * (1 - (t - U2) / 0.6), 0)
    if t < 3.2:
        put(img, '紙を折って開いたら…', 540, 190, 80, alpha=min(1, (3.2 - t) / 0.4))
        put(img, '何が出る？', 540, 300, 76, (255, 226, 60), 1 + 0.04 * np.sin(t * 5), alpha=min(1, (3.2 - t) / 0.4))
    if f == 0:
        first_img = img.copy()
    if f >= NF - XF:
        k2 = (f - (NF - XF)) / XF
        img = cv2.addWeighted(img, 1 - k2, first_img, k2, 0)
    enc.write(img)
enc.close()
mux(OUT + '.v.mp4', OUT + '.wav', OUT); os.remove(OUT + '.v.mp4'); os.remove(OUT + '.wav')
print('done', OUT)
