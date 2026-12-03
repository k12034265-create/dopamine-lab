"""すき間ゼロの板はめ（非ボール型・隙間ゼロのパズル v2 の別スクリプト）。
木の床に長方形の穴がひとつ。大きな木の板（10〜14枚）が画面の外からすべり込み、くるっと回って穴にストンと落ちる。
板の分け方は「風車（ピンホイール）」と「縦横の切り分け」を組み合わせるので、最後まで並びが読めない。
最後の1枚は穴の上で横向きに浮かんで止まり、くるっと回ってぴったり落ちる → 継ぎ目が消えて「穴が消えた！」。
外部で伸びている「○枚のテーブル、穴がなくなるまで」型（12/3 調査）の構成だけを使う。映像はすべて自前の手続き生成。
0秒で穴全体（埋める器）が見え、2枚がはまり済み・3枚目が飛んでくる途中から始まる。下に「穴 残り○%」。
使い方: python gen/perfectfit.py SEED 出力.mp4 [--dur 26]
テスト: FRAMES=120 python gen/perfectfit.py 1 /tmp/x.mp4 （先頭120フレームだけ描く）
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
ARGS = sys.argv[1:]
DUR_ = 26.0
if '--dur' in ARGS:
    _i = ARGS.index('--dur'); DUR_ = float(ARGS[_i + 1]); del ARGS[_i:_i + 2]
import lib
lib.DUR = DUR_; lib.NF = int(DUR_ * 60)
from lib import *
from scipy.signal import butter, lfilter
from scipy.io import wavfile
DUR = lib.DUR; NF = lib.NF

SEED = int(ARGS[0]) if len(ARGS) > 0 else 1
OUT = ARGS[1] if len(ARGS) > 1 else 'perfectfit.mp4'
rng = np.random.default_rng(SEED)

U = 60                    # 1 unit in px
GW, GH = 12, 16           # hole size in units
HX, HY = (W - GW * U) // 2, 470
HW, HH = GW * U, GH * U
LOOP_XF = 24


# ---------------- partition of the hole into planks
def partition(rng):
    out = []

    def leaf_ok(w, h):
        return w * h <= 24 and min(w, h) >= 2

    def split(x, y, w, h, d):
        if leaf_ok(w, h) and (d > 0 and (rng.random() < 0.55 or w * h <= 12)):
            out.append((x, y, w, h)); return
        if w >= 6 and h >= 6 and rng.random() < 0.6:
            for _ in range(30):
                a = int(rng.integers(2, w - 3)); cw = int(rng.integers(2, w - a - 1))
                b = int(rng.integers(2, h - 3)); ch = int(rng.integers(2, h - b - 1))
                if w - a - cw >= 2 and h - b - ch >= 2:
                    parts = [(x, y, a + cw, b), (x + a + cw, y, w - a - cw, b + ch),
                             (x + a, y + b + ch, w - a, h - b - ch), (x, y + b, a, h - b), (x + a, y + b, cw, ch)]
                    for p in parts:
                        split(*p, d + 1)
                    return
        if w >= h and w >= 4:
            c = int(rng.integers(2, w - 1)); split(x, y, c, h, d + 1); split(x + c, y, w - c, h, d + 1); return
        if h >= 4:
            c = int(rng.integers(2, h - 1)); split(x, y, w, c, d + 1); split(x, y + c, w, h - c, d + 1); return
        out.append((x, y, w, h))

    split(0, 0, GW, GH, 0)
    return out


for attempt in range(500):
    P = partition(rng)
    if 10 <= len(P) <= 14 and all(min(p[2], p[3]) >= 2 and max(p[2], p[3]) <= 9 for p in P):
        big = [p for p in P if p[2] != p[3]]
        if big:
            break
NP = len(P)
# last piece: a non-square plank (so it must rotate to fit), preferably interior
cands = [k for k, p in enumerate(P) if p[2] != p[3]]
kL = max(cands, key=lambda k: -abs(P[k][0] + P[k][2] / 2 - GW / 2) - abs(P[k][1] + P[k][3] / 2 - GH / 2) + rng.random() * 3)
rest = [k for k in range(NP) if k != kL]
rng.shuffle(rest)
order = rest + [kL]

# ---------------- wood textures
WOODS = [  # BGR base tints
    (70, 96, 168),    # rose-wood (reddish)
    (120, 170, 214),  # ash (light)
    (52, 74, 112),    # walnut (dark)
    (96, 140, 200),   # oak
    (88, 108, 182),   # cherry
]


def wood(w, h, tint, along_x, seed, ring=16.0):
    r = np.random.default_rng(seed)
    if along_x:
        sm = cv2.resize(r.random((max(2, h // 10), max(2, w // 90))).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
        across = np.mgrid[0:h, 0:w][0].astype(np.float32)
        fine = cv2.resize(r.random((h, max(2, w // 40))).astype(np.float32), (w, h), interpolation=cv2.INTER_LINEAR)
    else:
        sm = cv2.resize(r.random((max(2, h // 90), max(2, w // 10))).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
        across = np.mgrid[0:h, 0:w][1].astype(np.float32)
        fine = cv2.resize(r.random((max(2, h // 40), w)).astype(np.float32), (w, h), interpolation=cv2.INTER_LINEAR)
    v = 0.5 + 0.5 * np.sin(2 * np.pi * (across / ring + 2.6 * sm))
    v = v ** 3
    lum = 0.86 + 0.16 * (1 - v) + 0.06 * (fine - 0.5)
    img = np.stack([np.full((h, w), c, np.float32) for c in tint], -1) * lum[..., None]
    return np.clip(img, 0, 255)


# floor: light planks running horizontally
floor_tint = [(150, 186, 214), (128, 160, 196), (160, 176, 190)][SEED % 3]
floor = np.zeros((H, W, 3), np.float32)
PL = 150
for i, y0 in enumerate(range(0, H, PL)):
    off = int(rng.integers(0, 600))
    strip = wood(W + 600, PL, tuple(c * rng.uniform(0.94, 1.04) for c in floor_tint), True, SEED * 100 + i, 22.0)
    floor[y0:y0 + PL] = strip[:min(PL, H - y0), off:off + W]
    floor[y0:y0 + 2] *= 0.72
    # butt joints
    jx = int(rng.integers(100, W - 100))
    floor[y0:y0 + PL, jx:jx + 2] *= 0.72
# vignette
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
vig = 1 - 0.32 * np.clip(np.hypot((xx - W / 2) / W, (yy - 950) / H) * 1.6, 0, 1) ** 2
floor *= vig[..., None]
floor_u8 = np.clip(floor, 0, 255).astype(np.uint8)

# hole: dark recess with inner shadow
bg = floor.copy()
hole = np.zeros((HH, HW, 3), np.float32) + np.array([26, 30, 36], np.float32)
hy, hx = np.mgrid[0:HH, 0:HW].astype(np.float32)
sh = np.exp(-hy / 40) * 0.8 + np.exp(-hx / 40) * 0.6
hole *= (1 - np.clip(sh, 0, 0.85))[..., None]
bg[HY:HY + HH, HX:HX + HW] = hole
# rim: light bottom/right edge, dark top/left edge (depth)
cv2.rectangle(bg, (HX - 4, HY - 4), (HX + HW + 3, HY + HH + 3), (60, 72, 88), 4)
bg[HY + HH:HY + HH + 4, HX:HX + HW] = np.minimum(255, bg[HY + HH:HY + HH + 4, HX:HX + HW] * 1.25)
bg[HY:HY + HH, HX + HW:HX + HW + 4] = np.minimum(255, bg[HY:HY + HH, HX + HW:HX + HW + 4] * 1.25)
bg_u8 = np.clip(bg, 0, 255).astype(np.uint8)

# piece sprites
tints = rng.permutation(len(WOODS))
SPR, SPR_FLAT = [], []
for k, (x, y, w, h) in enumerate(P):
    pw, ph = w * U, h * U
    tint = WOODS[tints[k % len(WOODS)]]
    tint = tuple(c * rng.uniform(0.95, 1.05) for c in tint)
    tex = wood(pw, ph, tint, pw >= ph, SEED * 1000 + k)
    flat = tex.copy()
    b = 7  # bevel
    tex[:b] = np.minimum(255, tex[:b] * 1.28); tex[:, :b] = np.minimum(255, tex[:, :b] * 1.18)
    tex[-b:] *= 0.62; tex[:, -b:] *= 0.7
    tex[:2] *= 0.6; tex[:, :2] *= 0.6; tex[-2:] *= 0.45; tex[:, -2:] *= 0.45
    SPR.append(np.clip(tex, 0, 255).astype(np.uint8))
    SPR_FLAT.append(np.clip(flat, 0, 255).astype(np.uint8))

# ---------------- timing
T_LAST = DUR - 4.6
T_APPEAR = T_LAST - 3.4      # last piece flies in and hovers (rotated)
T_ROT0, T_ROT1 = T_LAST - 1.2, T_LAST - 0.45
TRAVEL = 0.95
n_rest = NP - 1
# landing times: 2 already placed before t=0, 3rd lands ~0.5s
lands = []
t_end = T_APPEAR - 0.5
first_land = 0.45
gaps = np.linspace(1.0, 0.65, n_rest - 3)
gaps = gaps / gaps.sum() * (t_end - first_land)
lands = [-2.0, -1.0, first_land] + list(first_land + np.cumsum(gaps))
lands = np.array(lands[:n_rest])
starts = lands - TRAVEL


def target(k):
    x, y, w, h = P[k]
    return HX + (x + w / 2) * U, HY + (y + h / 2) * U


def entry(k):
    """start position (off-screen) and rotation for piece k"""
    cx, cy = target(k)
    r = np.random.default_rng(SEED * 77 + k)
    d = [cx - HX, HX + HW - cx, cy - HY, HY + HH - cy]
    side = int(np.argmin(d)) if r.random() < 0.7 else int(r.integers(4))
    if side == 0:
        sx, sy = -380, cy + r.uniform(-260, 260)
    elif side == 1:
        sx, sy = W + 380, cy + r.uniform(-260, 260)
    elif side == 2:
        sx, sy = cx + r.uniform(-260, 260), -420
    else:
        sx, sy = cx + r.uniform(-260, 260), H + 420
    ang = r.choice([-1, 1]) * r.uniform(35, 100)
    return sx, sy, ang


ENTRY = [entry(k) for k in range(NP)]


def ease_out(u):
    return 1 - (1 - u) ** 3


def pose(j, t):
    """returns (cx, cy, angle, lift) or None if not visible; lift 0 = landed"""
    k = order[j]
    tx, ty = target(k)
    if j == NP - 1:
        if t < T_APPEAR:
            return None
        sx, sy, _ = ENTRY[k]
        hov = (tx, ty - 10)
        if t < T_APPEAR + 0.9:
            u = ease_out((t - T_APPEAR) / 0.9)
            return sx + (hov[0] - sx) * u, sy + (hov[1] - sy) * u, 90 + 120 * (1 - u), 1.0
        if t < T_ROT0:
            return hov[0], hov[1] + 6 * np.sin((t - T_APPEAR) * 5), 90, 1.0
        if t < T_ROT1:
            u = (t - T_ROT0) / (T_ROT1 - T_ROT0)
            u = u * u * (3 - 2 * u)
            return hov[0], hov[1], 90 * (1 - u), 1.0
        if t < T_LAST:
            u = (t - T_ROT1) / (T_LAST - T_ROT1)
            return tx, hov[1] + (ty - hov[1]) * u, 0, 1 - u * u
        return tx, ty, 0, 0.0
    if t < starts[j]:
        return None
    if t >= lands[j]:
        return tx, ty, 0, 0.0
    u = (t - starts[j]) / TRAVEL
    sx, sy, a0 = ENTRY[k]
    um = min(1.0, u / 0.8)
    e = ease_out(um)
    cx = sx + (tx - sx) * e; cy = sy + (ty - sy) * e
    ang = a0 * (1 - e)
    lift = 1.0 if u < 0.8 else 1 - ((u - 0.8) / 0.2) ** 2
    return cx, cy, ang, lift


# ---------------- audio
au = Audio(SEED)
PENT = [0, 2, 4, 7, 9]
bb, ba = butter(2, [900 / (SR / 2), 4000 / (SR / 2)], 'band')
wb, wa = butter(2, [400 / (SR / 2), 2500 / (SR / 2)], 'band')


def thock(freq, vol=1.0):
    t = np.arange(int(0.45 * SR)) / SR
    body = np.sin(2 * np.pi * freq * t) * np.exp(-t * 22) + 0.35 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 45)
    click = lfilter(bb, ba, au.rng.normal(0, 1, len(t))) * np.exp(-t * 120) * 0.5
    low = np.sin(2 * np.pi * np.cumsum(120 * np.exp(-t * 25) + 48) / SR) * np.exp(-t * 14) * 0.9
    return (body * 0.45 + click + low) * vol


def whoosh(d=0.6, vol=1.0):
    t = np.arange(int(d * SR)) / SR
    env = np.sin(np.pi * t / d) ** 2
    return lfilter(wb, wa, au.rng.normal(0, 1, len(t))) * env * 0.25 * vol


for j in range(NP - 1):
    if lands[j] < 0:
        continue
    k = order[j]
    step = j + 2
    note = 196 * 2 ** ((PENT[step % 5] + 12 * (step // 5)) / 12)
    pan = 0.25 + 0.5 * (target(k)[0] / W)
    au.add(whoosh(0.7, 0.8), starts[j] + 0.1, pan)
    au.add(thock(note, 0.75), lands[j], pan)
au.beat(108, lambda t: min(1.0, t / T_APPEAR) * 0.8, 0.0, T_APPEAR)
au.add(whoosh(0.9, 1.0), T_APPEAR, 0.5)
for i in range(4):  # ratchet clicks while rotating
    au.add(au.pluck(1200, decay=60, dur=0.08, bright=0.9), T_ROT0 + i * (T_ROT1 - T_ROT0) / 4, 0.5, 0.2)
au.riser(T_LAST, 3.2, 0.45)
au.add(thock(110, 1.4), T_LAST, 0.5)
au.add(au.smash(7), T_LAST, 0.5, 0.55)
for j, m in enumerate((1, 1.25, 1.5, 2, 2.5)):
    au.add(au.pluck(392 * m, decay=1.2, dur=3), T_LAST + 0.5 + 0.08 * j, 0.3 + 0.1 * j, 0.2)
n = int(DUR * SR)
outw = np.tanh(np.stack([au.L[:n], au.R[:n]], 1) * 1.3) * 0.92
fd = int(0.4 * SR); outw[-fd:] *= np.linspace(1, 0.3, fd)[:, None]
wavfile.write(OUT + '.wav', SR, (outw * 32767).astype(np.int16))


# ---------------- video helpers
def draw_piece(img, k, cx, cy, ang, lift, gain=1.0, flat=False):
    spr = SPR_FLAT[k] if flat else SPR[k]
    h, w = spr.shape[:2]
    sc = 1 + 0.1 * lift
    S = int(np.hypot(w, h) * sc) + 8
    big = np.zeros((S, S, 3), np.uint8); bm = np.zeros((S, S), np.uint8)
    ox, oy = (S - w) // 2, (S - h) // 2
    big[oy:oy + h, ox:ox + w] = spr; bm[oy:oy + h, ox:ox + w] = 255
    M = cv2.getRotationMatrix2D((S / 2, S / 2), ang, sc)
    big = cv2.warpAffine(big, M, (S, S)); bm = cv2.warpAffine(bm, M, (S, S))
    x0, y0 = int(round(cx - S / 2)), int(round(cy - S / 2))
    if lift > 0.01:  # drop shadow
        so = int(34 * lift)
        sm = cv2.GaussianBlur(bm, (0, 0), 6 + 10 * lift).astype(np.float32) / 255 * (0.55 * min(1, lift * 2))
        sx0, sy0 = x0 + so, y0 + so
        xa, ya, xb, yb = max(0, sx0), max(0, sy0), min(W, sx0 + S), min(H, sy0 + S)
        if xa < xb and ya < yb:
            a = sm[ya - sy0:yb - sy0, xa - sx0:xb - sx0, None]
            img[ya:yb, xa:xb] = (img[ya:yb, xa:xb] * (1 - a)).astype(np.uint8)
    xa, ya, xb, yb = max(0, x0), max(0, y0), min(W, x0 + S), min(H, y0 + S)
    if xa >= xb or ya >= yb:
        return
    a = bm[ya - y0:yb - y0, xa - x0:xb - x0, None].astype(np.float32) / 255
    src = big[ya - y0:yb - y0, xa - x0:xb - x0].astype(np.float32) * gain
    img[ya:yb, xa:xb] = (img[ya:yb, xa:xb] * (1 - a) + np.minimum(255, src) * a).astype(np.uint8)


def stamp(img, k, flat=False):
    x, y, w, h = P[k]
    img[HY + y * U:HY + (y + h) * U, HX + x * U:HX + (x + w) * U] = (SPR_FLAT if flat else SPR)[k]


# final target image: floor + seamless pieces, no rim
final = floor_u8.copy()
for k in range(NP):
    stamp(final, k, flat=True)
# distance map for the finale wave
lcx, lcy = target(kL)
dist = np.hypot(xx - lcx, yy - lcy)
inhole = np.zeros((H, W), bool); inhole[HY:HY + HH, HX:HX + HW] = True

TOTAL = GW * GH
area = np.array([P[k][2] * P[k][3] for k in order])
enc = Enc(OUT + '.v.mp4')
LIMIT = int(os.environ.get('FRAMES', NF))
base = bg_u8.copy()
stamped = [False] * NP
first = None
sparks = []
flash = 0.0
for f in range(min(NF, LIMIT)):
    t = f / FPS
    # stamp newly landed pieces into the static base
    for j in range(NP):
        if not stamped[j] and ((j < NP - 1 and t >= lands[j]) or (j == NP - 1 and t >= T_LAST)):
            stamp(base, order[j]); stamped[j] = True
    img = base.copy()
    # landing flash
    for j in range(NP):
        tl = lands[j] if j < NP - 1 else T_LAST
        age = t - tl
        if 0 <= age < 0.3:
            x, y, w, h = P[order[j]]
            sl = (slice(HY + y * U, HY + (y + h) * U), slice(HX + x * U, HX + (x + w) * U))
            img[sl] = np.minimum(255, img[sl].astype(np.float32) * (1 + 0.45 * (1 - age / 0.3))).astype(np.uint8)
    # moving pieces (landing ones first, the hovering last piece on top)
    for j in range(NP):
        if stamped[j]:
            continue
        ps = pose(j, t)
        if ps is None:
            continue
        cx, cy, ang, lift = ps
        draw_piece(img, order[j], cx, cy, ang, lift)
    placed = int(sum(area[j] for j in range(NP) if stamped[j]))
    # finale: brightness wave + seams vanish
    if t >= T_LAST:
        tt = t - T_LAST
        r = tt * 1400
        band = np.clip(1 - np.abs(dist - r) / 120, 0, 1) * inhole
        if band.any():
            img = np.minimum(255, img.astype(np.float32) * (1 + 0.5 * band[..., None])).astype(np.uint8)
        if tt > 0.5:
            u = min(1.0, (tt - 0.5) / 1.0)
            img = cv2.addWeighted(img, 1 - u, final, u, 0)
        if t - 1 / FPS < T_LAST:
            flash = 0.35
            for _ in range(80):
                sparks.append([rng.uniform(HX, HX + HW), rng.uniform(HY, HY + HH), rng.uniform(0.4, 1.4), rng.uniform(0, 6)])
    if sparks:
        lay = np.zeros_like(img)
        for sp in sparks:
            x_, y_, life, ph = sp
            a_ = max(0.0, 1 - (t - T_LAST) / (life + 1.8))
            tw = (0.5 + 0.5 * np.sin(t * 12 + ph)) * a_
            if tw > 0.05:
                L_ = int(6 + 16 * tw)
                c_ = tuple(int(v * tw) for v in (255, 255, 255))
                cv2.line(lay, (int(x_ - L_), int(y_)), (int(x_ + L_), int(y_)), c_, 3)
                cv2.line(lay, (int(x_), int(y_ - L_)), (int(x_), int(y_ + L_)), c_, 3)
        img = cv2.add(img, lay)
    if flash > 0.02:
        img = cv2.addWeighted(img, 1.0, np.full_like(img, 255), flash, 0)
    flash *= 0.9
    # texts
    pct = 100 * (TOTAL - placed) / TOTAL
    if t < T_LAST:
        put(img, f'板{NP}枚、穴はひとつ。', 540, 150, 74)
        put(img, 'すき間ゼロでふさがる？', 540, 260, 80, (255, 226, 60), 1 + 0.03 * np.sin(t * 5))
        bump = 1.0
        for v in lands:
            if 0 <= t - v < 0.3:
                bump = 1 + 0.2 * np.exp(-(t - v) * 10)
        if t < T_APPEAR:
            put(img, f'穴 残り {pct:.0f}%', 540, 1580, 84, (255, 255, 255), bump)
        else:
            put(img, f'穴 残り {pct:.0f}%…最後の1枚', 540, 1580, 72, (255, 170, 120), 1 + 0.05 * np.sin(t * 9))
            if T_APPEAR + 0.9 < t < T_ROT1:
                put(img, '入る…？', 540, 1700, 80, (255, 226, 60), 1 + 0.08 * np.sin(t * 10))
    else:
        s_ = 1 + 1.2 * np.exp(-(t - T_LAST) * 7)
        put(img, '穴が消えた！', 540, 150, 92, (255, 226, 60), s_)
        put(img, 'すき間ゼロ！', 540, 260, 80, (255, 255, 255), s_)
        put(img, '穴 残り 0%', 540, 1580, 88, (255, 255, 255), s_)
    if f == 0:
        first = img.copy()
    if f >= NF - LOOP_XF:
        k2 = (f - (NF - LOOP_XF)) / LOOP_XF
        img = cv2.addWeighted(img, 1 - k2, first, k2, 0)
    enc.write(img)
enc.close()
mux(OUT + '.v.mp4', OUT + '.wav', OUT); os.remove(OUT + '.v.mp4'); os.remove(OUT + '.wav')
print('pieces', NP, 'last', P[kL], 'attempts', attempt, 'T_LAST', round(T_LAST, 2))
