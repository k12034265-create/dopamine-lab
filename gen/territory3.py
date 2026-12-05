"""陣取り対決・3色版（陣取り v3）。
赤・黄・青の3色のインクがマス目を塗り広げ合う。前半は空きマスを取り合い、全部埋まったあとは境界で押し合い。
1位が何度も入れ替わり、最後に勝った色が光って「○の勝ち！」。下に3色の綱引きバー。
使い方: python gen/territory3.py SEED 出力.mp4 [--dur 26]
テスト: FRAMES=120 python gen/territory3.py 1 /tmp/x.mp4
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
DUR = lib.DUR; NF = lib.NF

SEED = int(ARGS[0]) if len(ARGS) > 0 else 1
OUT = ARGS[1] if len(ARGS) > 1 else 'territory3.mp4'
rng = np.random.default_rng(SEED)

GC, GR = 48, 64
CELL = 20
BX = (W - GC * CELL) // 2
BY = 1010 - GR * CELL // 2
NC = 3
NAMES = {1: '赤', 2: '黄', 3: '青'}
COL = {1: (70, 70, 255), 2: (40, 205, 255), 3: (255, 170, 40)}           # BGR
COL_RGB = {1: (255, 80, 80), 2: (255, 215, 50), 3: (60, 180, 255)}

LOOP_XF = 24
T_FULL = 6.5
T_END = DUR - 3.6
WIN = int(rng.integers(1, 4))
# 1位の並び（連続しない・最後は WIN）。4〜5フェーズ
nph = int(rng.integers(4, 6))
order = [WIN]
for _ in range(nph - 1):
    order.insert(0, int(rng.choice([c for c in (1, 2, 3) if c != order[0]])))
knots_t = list(np.linspace(T_FULL, T_END - 2.5, nph)) + [T_END]
knots_v = []
for i, ld in enumerate(order + [WIN]):
    final = i == len(order)
    m = (0.44 + 0.04 * rng.random()) if final else (0.40 + 0.06 * rng.random())
    others = [c for c in (1, 2, 3) if c != ld]
    sp = 0.5 + (0.12 if final else 0.08) * (rng.random() - 0.5) * 2
    v = {ld: m, others[0]: (1 - m) * sp, others[1]: (1 - m) * (1 - sp)}
    if i == 0:
        v = {c: 1 / 3 + (v[c] - 1 / 3) * 0.4 for c in (1, 2, 3)}
    knots_v.append([v[1], v[2], v[3]])
knots_v = np.array(knots_v)
print('order', order, 'win', WIN)


def target(t):
    return np.array([np.interp(t, knots_t, knots_v[:, k]) for k in range(3)])


g = np.zeros((GR, GC), np.uint8)
noise = [None] + [cv2.GaussianBlur(rng.random((GR, GC)).astype(np.float32), (0, 0), 3) for _ in range(3)]
for k in range(1, 4):
    noise[k] = (noise[k] - noise[k].min()) / (np.ptp(noise[k]) + 1e-6)
# 種：12個（各色4個）、盤面に散らす
pts = []
for k in range(12):
    s_ = k % 3 + 1
    for _try in range(200):
        r = int(rng.integers(3, GR - 3)); c = int(rng.integers(3, GC - 3))
        if all((r - a) ** 2 + (c - b) ** 2 > 90 for a, b, _ in pts):
            break
    pts.append((r, c, s_))
for r, c, s_ in pts:
    g[max(0, r - 1):r + 2, max(0, c - 1):c + 2] = s_

K8 = np.array([[1, 1, 1], [1, 0, 1], [1, 1, 1]], np.float32)


def counts(gg):
    return [None] + [cv2.filter2D((gg == k).astype(np.float32), -1, K8, borderType=cv2.BORDER_CONSTANT) for k in (1, 2, 3)]


def grow_step(gg, rate):
    n = counts(gg)
    emp = gg == 0
    hit = np.zeros((4,) + gg.shape, bool)
    for k in (1, 2, 3):
        p = 1 - (1 - rate * (0.6 + 0.8 * noise[k])) ** n[k]
        hit[k] = rng.random(gg.shape) < p
    # 複数当たったらランダムに1つ
    key = np.where(hit[1:], rng.random((3,) + gg.shape), -1)
    best = key.argmax(0) + 1
    got = emp & (key.max(0) >= 0)
    gg[got] = best[got]
    return int(got.sum())


def battle_step(gg, bias, heat):
    n = counts(gg)
    P = np.zeros((4,) + gg.shape, np.float32)
    bs = np.zeros(gg.shape, np.float32)
    for k in (1, 2, 3):
        bs[gg == k] = bias[k - 1]
    for u in (1, 2, 3):
        P[u] = heat * (n[u] / 8) ** 2 * np.exp(bias[u - 1] - bs)
        P[u][gg == u] = 0
    tot = P[1:].sum(0)
    flip = (gg > 0) & (rng.random(gg.shape) < np.minimum(tot, 0.9))
    r = rng.random(gg.shape) * np.maximum(tot, 1e-9)
    c1 = P[1]; c2 = P[1] + P[2]
    new = np.where(r < c1, 1, np.where(r < c2, 2, 3)).astype(np.uint8)
    gg[flip] = new[flip]
    return int(flip.sum())


RATE0 = float(os.environ.get('RATE0', 0.0036))
PRE = 1.4
SUB = 3
frames, shares, events = [], [], []
tot = GR * GC
f = -int(PRE * FPS)
bias_i = np.zeros(3)
while f < NF:
    t = f / FPS
    nchg = 0
    for _ in range(SUB):
        if (g == 0).any():
            rate = RATE0 * (0.6 + 1.2 * max(0.0, (t + PRE) / (T_FULL + PRE)) ** 1.5)
            nchg += grow_step(g, rate)
        if t < T_END and t > T_FULL * 0.6:
            fl = max(1, (g > 0).sum())
            sh = np.array([(g == k).sum() / fl for k in (1, 2, 3)])
            err = target(max(t, T_FULL)) - sh
            bias_i = np.clip(bias_i + err * 0.02, -0.6, 0.6)
            bias = np.clip(err * 9 + bias_i, -2.2, 2.2)
            heat = 0.10 if (g == 0).any() else 0.16
            nchg += battle_step(g, bias, heat)
    if f >= 0:
        frames.append(g.copy())
        shares.append(np.array([(g == k).sum() / tot for k in (1, 2, 3)]))
        events.append(nchg)
    f += 1
LEAD = []
cur = None
for sh in shares:
    a = int(np.argmax(sh)) + 1
    if cur is None or sh[a - 1] - sh[cur - 1] > 0.02:
        cur = a
    LEAD.append(cur)
fin = shares[int(T_END * FPS)]
WINNER = int(np.argmax(fin)) + 1
print('target win', WIN, 'actual', WINNER, 'final', np.round(fin, 3))

# ---------------- audio
au = Audio(SEED)
au.beat(100, lambda tt: min(1.0, 0.25 + 0.75 * tt / T_END), 0.0, T_END)
PENT = [0, 2, 4, 7, 9]
last_lead = None
for fi in range(0, min(len(frames), int(T_END * FPS)), 3):
    tt = fi / FPS
    n_ = sum(events[fi:fi + 3])
    if n_ > 0:
        k = int(rng.integers(5))
        vol = min(0.12, 0.012 * np.sqrt(n_))
        au.add(au.pluck(523 * 2 ** (PENT[k] / 12) * (1 if rng.random() < 0.5 else 0.5), decay=30, dur=0.15, bright=0.1),
               tt, rng.random(), vol)
    ld = LEAD[fi]
    if tt > T_FULL * 0.8 and last_lead is not None and ld != last_lead:
        au.add(au.pluck((392, 440, 494)[ld - 1], decay=4, dur=0.8), tt, 0.5, 0.35)
        au.add(au.pluck((587, 659, 740)[ld - 1], decay=4, dur=0.8), tt + 0.05, 0.5, 0.25)
    last_lead = ld
au.riser(T_END, 4.0, 0.6)
au.add(au.smash((5, 7, 9)[WINNER - 1]), T_END, 0.5, 0.85)
for j, mm in enumerate((1, 1.25, 1.5, 2, 2.5)):
    au.add(au.pluck(330 * mm, decay=1.4, dur=3), T_END + 0.1 + 0.07 * j, 0.5, 0.25)
n = int(DUR * SR)
outw = np.tanh(np.stack([au.L[:n], au.R[:n]], 1) * 1.3) * 0.92
fd = int(0.4 * SR); outw[-fd:] *= np.linspace(1, 0.3, fd)[:, None]
from scipy.io import wavfile
wavfile.write(OUT + '.wav', SR, (outw * 32767).astype(np.int16))

# ---------------- video
bg = make_bg(1010, (30, 18, 34))
enc = Enc(OUT + '.v.mp4')
first = None
flash = 0.0
LIMIT = int(os.environ.get('FRAMES', NF))
lastchg = np.full((GR, GC), -9.0, np.float32)
prev = frames[0].copy()
cellmask = np.zeros((GR * CELL, GC * CELL), np.float32)
for i in range(GR):
    for j in range(GC):
        cellmask[i * CELL + 1:(i + 1) * CELL - 1, j * CELL + 1:(j + 1) * CELL - 1] = 1
cellmask = cellmask[..., None]
pal = np.zeros((4, 3), np.float32)
pal[0] = (40, 32, 44); pal[1] = COL[1]; pal[2] = COL[2]; pal[3] = COL[3]
lead_prev = None
lead_pop = 0.0
for f in range(min(NF, LIMIT)):
    t = f / FPS
    gg = frames[f]
    lastchg[gg != prev] = t
    prev = gg
    small = pal[gg].copy()
    age = t - lastchg
    hot = np.exp(-np.maximum(age, 0) * 5)[..., None]
    small = small + (255 - small) * hot * 0.55
    if t >= T_END:
        q = t - T_END
        dim = min(1.0, q * 2.5)
        small[(gg != WINNER) & (gg > 0)] *= (1 - 0.6 * dim)
        # 勝った色にキラッと光の帯
        yy, xx = np.mgrid[0:GR, 0:GC]
        band = np.exp(-(((xx / GC + yy / GR) - q * 1.4) ** 2) * 18)
        m = (gg == WINNER)
        small[m] = small[m] + (255 - small[m]) * band[m][:, None] * 0.7
    big = cv2.resize(small, (GC * CELL, GR * CELL), interpolation=cv2.INTER_NEAREST) * cellmask
    lay = np.zeros((H, W, 3), np.uint8)
    lay[BY:BY + GR * CELL, BX:BX + GC * CELL] = np.clip(big, 0, 255).astype(np.uint8)
    cv2.rectangle(lay, (BX - 6, BY - 6), (BX + GC * CELL + 5, BY + GR * CELL + 5), (90, 80, 100), 3)
    img = glow(bg, lay, 0.25, 5)
    sh = shares[f]
    bx0, bx1, byc = 90, W - 90, 1760
    tot_ = max(1e-6, sh.sum())
    xs = [bx0]
    for k in range(3):
        xs.append(int(xs[-1] + (bx1 - bx0) * sh[k] / tot_))
    xs[-1] = bx1
    for k in range(3):
        cv2.rectangle(img, (xs[k], byc - 28), (xs[k + 1], byc + 28), COL[k + 1], -1)
    cv2.rectangle(img, (bx0, byc - 28), (bx1, byc + 28), (255, 255, 255), 3)
    ldk = LEAD[f]
    for k, xc in zip((1, 2, 3), (220, 540, 860)):
        sc = 1.12 if k == ldk and t > T_FULL * 0.8 else 1.0
        put(img, f'{NAMES[k]} {round(100 * sh[k - 1])}%', xc, byc - 95, 64, COL_RGB[k], sc)
    ld = LEAD[f]
    if lead_prev is not None and ld != lead_prev and t > 1:
        lead_pop = 1.0
        flash = max(flash, 0.12)
    lead_prev = ld
    lead_pop *= 0.93
    if t < T_END:
        put(img, '赤・黄・青、塗り合ったら…', 540, 180, 74)
        put(img, '最後に勝つのはどれ？', 540, 285, 70, (255, 226, 60), 1 + 0.04 * np.sin(t * 5))
        if lead_pop > 0.05 and t > T_FULL * 0.8:
            put(img, '1位交代！', 540, BY + GR * CELL // 2, 150, COL_RGB[ld], 1 + 0.5 * lead_pop, min(1.0, lead_pop * 1.5))
    else:
        if t - 1 / FPS < T_END:
            flash = 0.5
        s_ = 1 + 1.4 * np.exp(-(t - T_END) * 7)
        put(img, f'{NAMES[WINNER]}の勝ち！', 540, 240, 120, COL_RGB[WINNER], s_)
    flash *= 0.88
    if flash > 0.02:
        img = cv2.addWeighted(img, 1.0, np.full_like(img, 255), flash, 0)
    if f == 0:
        first = img.copy()
    if f >= NF - LOOP_XF:
        k2 = (f - (NF - LOOP_XF)) / LOOP_XF
        img = cv2.addWeighted(img, 1 - k2, first, k2, 0)
    enc.write(img)
enc.close()
mux(OUT + '.v.mp4', OUT + '.wav', OUT); os.remove(OUT + '.v.mp4'); os.remove(OUT + '.wav')
lead_changes = sum(1 for i in range(1, int(T_END * FPS)) if LEAD[i] != LEAD[i - 1])
print('winner', NAMES[WINNER], 'final', np.round(shares[int(T_END * FPS)], 3), 'lead changes', lead_changes)
