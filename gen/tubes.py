"""色ちがいのチューブ（非ボール型・「どれが最後に満タン？」の2つ目）。
上のじょうごから注いだ水が、分かれ道（2→4→8）を通って8本のチューブに半分ずつ流れ込む。
チューブは高さ（容量）がバラバラ。満タンになったチューブの分は、となりの枝へ回る。
0秒で水はもう流れていて、全チューブに少し入っている。最後に満タンになるチューブの色がオチ。
（シャンパンタワー56〜58%の「最後に満タンになるのはどれ？」を、分かれ道＋色で作り直した型）
使い方: python gen/tubes.py SEED 出力.mp4 [--dur 26] [--spot]
  --spot: 残り2本になると、ほかのチューブを暗くして2本にスポットライト（上から光の筋）を当てる（v2で追加）。
  SEED はチューブの高さの組み合わせ（＝答え）を変える。最後が「一番高いチューブ」にならない SEED を選ぶと意外性が出る。
  実行すると最後に満タンになる色を表示する。
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
ARGS = sys.argv[1:]
DUR_ = 26.0
SPOT = '--spot' in ARGS
if SPOT:
    ARGS.remove('--spot')
if '--dur' in ARGS:
    _i = ARGS.index('--dur'); DUR_ = float(ARGS[_i + 1]); del ARGS[_i:_i + 2]
import lib
lib.DUR = DUR_; lib.NF = int(DUR_ * 60)
from lib import *
DUR = lib.DUR; NF = lib.NF

SEED = int(ARGS[0]) if len(ARGS) > 0 else 1
OUT = ARGS[1] if len(ARGS) > 1 else 'tubes.mp4'
rng = np.random.default_rng(SEED)

NT = 8
NAMES = ['赤', 'オレンジ', '黄色', '黄緑', '緑', '水色', '青', '紫']
HUES = [0.0, 0.07, 0.14, 0.25, 0.36, 0.5, 0.6, 0.78]
COL = [hsv(h, 0.85, 1.0) for h in HUES]
COLD = [hsv(h, 0.95, 0.62) for h in HUES]
cap = rng.uniform(0.45, 1.0, NT)

# ---------------- tree: node 1 = root, children 2n, 2n+1 ; leaves 8..15 -> tube k = n-8
def leaves(n):
    return [n - 8] if n >= 8 else leaves(2 * n) + leaves(2 * n + 1)
LV = {n: leaves(n) for n in range(1, 16)}

dt = 0.0005
fill = np.zeros(NT); full_t = np.full(NT, np.inf)
hist_s, hist, flow_hist = [], [], []
s = 0.0
while np.isinf(full_t).any():
    flow = np.zeros(16)
    def route(n, q):
        flow[n] += q
        if n >= 8:
            return
        kids = [c for c in (2 * n, 2 * n + 1) if not all(fill[k] >= cap[k] for k in LV[c])]
        for c in kids:
            route(c, q / len(kids))
    route(1, 1.0)
    inflow = flow[8:16]
    newly = (fill < cap) & (fill + inflow * dt >= cap)
    fill = np.minimum(cap, fill + inflow * dt)
    s += dt
    full_t[newly] = s
    if len(hist_s) == 0 or s - hist_s[-1] >= 0.002:
        hist_s.append(s); hist.append(fill.copy()); flow_hist.append(flow.copy())
hist_s.append(s); hist.append(fill.copy()); flow_hist.append(np.zeros(16))
hist_s = np.array(hist_s); hist = np.array(hist); flow_hist = np.array(flow_hist)
order = np.argsort(full_t)
LAST = int(order[-1])

# ---------------- timeline
LOOP_XF = 24
T_END = DUR - 4.0
ev = np.sort(full_t)
w = np.array([0.9 ** j for j in range(NT - 1)])
tv = np.concatenate([[0], np.cumsum(w[:-1])])
tv = 2.2 + tv / tv[-1] * (T_END - 4.0 - 2.2)
tv = np.concatenate([tv, [T_END]])
S0 = ev[0] * 0.6
KT = np.concatenate([[0.0], tv]); KS = np.concatenate([[S0], ev])
def state(t):
    sv = float(np.interp(min(t, T_END), KT, KS))
    j = min(len(hist_s) - 1, int(np.searchsorted(hist_s, sv)))
    return hist[j], flow_hist[j]
full_video = np.interp(full_t, KS, KT)
T_SPOT = float(np.sort(full_video)[NT - 3])   # moment only 2 tubes remain
SPOT_K = [int(k) for k in order[-2:]]

# ---------------- geometry
TW = 84
XS = [540 + (k - 3.5) * 124 for k in range(NT)]
BOT = 1560
TH = 640
tops = [BOT - int(TH * cap[k]) for k in range(NT)]
YL = [560, 680, 800]               # junction y per level 0,1,2
FUN_Y = 430
def nx(n):
    return float(np.mean([XS[k] for k in LV[n]]))
def lvl_of(n):
    return int(np.floor(np.log2(n)))
# edges: (child node, polyline)
EDGES = [(1, [(540, FUN_Y + 40), (540, YL[0])])]
for n in range(1, 8):
    L = lvl_of(n)
    for c in (2 * n, 2 * n + 1):
        yend = YL[L + 1] if c < 8 else tops[c - 8] + 20
        EDGES.append((c, [(nx(n), YL[L]), (nx(c), YL[L]), (nx(c), yend)]))

def poly(img, pts, col, th):
    p = np.array([[int(x), int(y)] for x, y in pts], np.int32)
    cv2.polylines(img, [p], False, col, th, cv2.LINE_AA)

# ---------------- audio
au = Audio(SEED)
from scipy.signal import butter, lfilter
from scipy.io import wavfile
n_ = int(DUR * SR)
b, a = butter(2, [300 / (SR / 2), 2200 / (SR / 2)], 'band')
pour = lfilter(b, a, np.random.default_rng(5).normal(0, 1, n_))
tt = np.arange(n_) / SR
envp = np.convolve(np.where(tt < T_END, 0.09, 0.0), np.ones(3000) / 3000, 'same')
au.add(pour * envp * (0.8 + 0.2 * np.sin(tt * 23) ** 2), 0, 0.5, 1.0)
# gurgle: rising tone per active tube (pitch = fill level)
for k in range(NT):
    tk = np.arange(0, DUR, 0.05)
    lv = np.array([state(x)[0][k] / cap[k] for x in tk])
    act = np.array([state(x)[1][8 + k] > 0 for x in tk]).astype(float)
    fr = np.interp(tt, tk, 300 + 500 * lv)
    am = np.interp(tt, tk, act) * 0.012
    au.add(np.sin(2 * np.pi * np.cumsum(fr) / SR) * am * (0.5 + 0.5 * np.sin(tt * 40 + k) ** 8), 0, 0.15 + 0.1 * k, 1.0)
PENT = [0, 2, 4, 7, 9]
for j, k in enumerate(order):
    tv_ = full_video[k]
    if tv_ >= T_END - 0.01:
        continue
    note = 392 * 2 ** ((PENT[j % 5] + 12 * (j // 5)) / 12 - 1)
    pan = 0.15 + 0.1 * k
    au.add(au.pluck(note, decay=7, dur=0.9, bright=0.6), tv_, pan, 0.36)
    au.add(au.pluck(note * 2, decay=12, dur=0.5, bright=0.2), tv_ + 0.01, 1 - pan, 0.12)
au.riser(T_END, 3.2, 0.5)
au.add(au.smash(7), T_END, 0.5, 0.7)
for j, m in enumerate((1, 1.25, 1.5, 2, 2.5)):
    au.add(au.pluck(523.25 * m, decay=1.3, dur=3), T_END + 0.1 + 0.07 * j, 0.3 + 0.1 * j, 0.22)
outw = np.tanh(np.stack([au.L[:n_], au.R[:n_]], 1) * 1.3) * 0.92
fd = int(0.4 * SR); outw[-fd:] *= np.linspace(1, 0.3, fd)[:, None]
wavfile.write(OUT + '.wav', SR, (outw * 32767).astype(np.int16))

# ---------------- video
bg = make_bg(1000, [(46, 14, 30), (40, 18, 46), (50, 26, 18)][SEED % 3])
cv2.rectangle(bg, (0, BOT + 14), (W, H), (24, 20, 28), -1)
cv2.line(bg, (0, BOT + 14), (W, BOT + 14), (90, 80, 100), 3)
# static pipes (glass) on bg
for c, pts in EDGES:
    poly(bg, pts, (95, 90, 105), 30)
    poly(bg, pts, (22, 18, 26), 22)
for n in range(1, 8):
    cv2.circle(bg, (int(nx(n)), YL[lvl_of(n)]), 17, (110, 105, 120), -1)
# funnel
cv2.fillPoly(bg, [np.array([(440, FUN_Y - 70), (640, FUN_Y - 70), (556, FUN_Y + 40), (524, FUN_Y + 40)], np.int32)], (70, 66, 80))
cv2.fillPoly(bg, [np.array([(458, FUN_Y - 62), (622, FUN_Y - 62), (548, FUN_Y + 34), (532, FUN_Y + 34)], np.int32)], (28, 24, 32))

WATER = (255, 235, 200)
enc = Enc(OUT + '.v.mp4')
first = None; flash = 0.0; sparks = []
LIMIT = int(os.environ.get('FRAMES', NF))
for f in range(min(NF, LIMIT)):
    t = f / FPS
    fl, fw = state(t)
    on = t < T_END
    sf = 1.0 if on else max(0.0, 1 - (t - T_END) / 0.6)
    lay = np.zeros((H, W, 3), np.uint8)
    # incoming stream + funnel water
    if sf > 0:
        wc = tuple(int(c * sf) for c in WATER)
        cv2.line(lay, (540, 0), (540, FUN_Y - 20), wc, 14)
        cv2.fillPoly(lay, [np.array([(478, FUN_Y - 40), (602, FUN_Y - 40), (546, FUN_Y + 30), (534, FUN_Y + 30)], np.int32)], tuple(int(c * 0.55) for c in wc))
    # water in pipes (thickness by flow) with moving highlights
    for c, pts in EDGES:
        q = fw[c]
        if q <= 0 or sf <= 0:
            continue
        th = int(6 + 12 * np.sqrt(q))
        wc = tuple(int(v * sf) for v in WATER)
        poly(lay, pts, wc, th)
        # dashes moving along polyline
        segs = [(np.array(pts[i], float), np.array(pts[i + 1], float)) for i in range(len(pts) - 1)]
        Ls = [np.linalg.norm(b_ - a_) for a_, b_ in segs]; tot = sum(Ls)
        ph = (t * 420) % 60
        d = ph
        while d < tot:
            acc = 0
            for (a_, b_), L_ in zip(segs, Ls):
                if d <= acc + L_ and L_ > 0:
                    p = a_ + (b_ - a_) * (d - acc) / L_
                    cv2.circle(lay, (int(p[0]), int(p[1])), max(2, th // 3), (255, 255, 255), -1)
                    break
                acc += L_
            d += 60
    # tubes
    nfull = 0
    for k in range(NT):
        x0, x1 = int(XS[k] - TW / 2), int(XS[k] + TW / 2)
        top = tops[k]
        r = fl[k] / cap[k]
        full = fl[k] >= cap[k] - 1e-9
        nfull += full
        hpx = int((BOT - top) * r)
        if hpx > 0:
            cv2.rectangle(lay, (x0 + 5, BOT - hpx), (x1 - 5, BOT), COLD[k], -1)
            cv2.rectangle(lay, (x0 + 5, BOT - hpx), (x1 - 5, min(BOT, BOT - hpx + 12)), COL[k], -1)
            cv2.rectangle(lay, (x0 + 12, BOT - hpx + 14), (x0 + 22, BOT - 8), tuple(min(255, int(c * 1.25)) for c in COL[k]), -1)
            # bubbles
            for j in range(5):
                u = (j * 0.37 + SEED * 0.11) % 1
                yb = BOT - ((t * (0.5 + 0.3 * u) + j * 0.21) % 1) * hpx
                if fw[8 + k] > 0 and yb > BOT - hpx + 6:
                    cv2.circle(lay, (int(x0 + 14 + u * (TW - 28)), int(yb)), 3, tuple(min(255, c + 70) for c in COL[k]), -1)
        # falling stream inside tube (in tube colour)
        if fw[8 + k] > 0 and sf > 0:
            th = int(5 + 10 * np.sqrt(fw[8 + k]))
            cv2.line(lay, (int(XS[k]), top + 20), (int(XS[k]), BOT - hpx), COL[k], th)
        age = t - full_video[k]
        gc = (255, 255, 255) if (0 <= age < 0.5) else (200, 195, 210)
        cv2.line(lay, (x0, top), (x0, BOT), gc, 3)
        cv2.line(lay, (x1, top), (x1, BOT), gc, 3)
        cv2.line(lay, (x0, BOT), (x1, BOT), gc, 3)
        cv2.line(lay, (x0 - 6, top), (x1 + 6, top), gc, 3)
        if 0 <= age < 0.7:
            q = age / 0.7
            cv2.circle(lay, (int(XS[k]), top + 10), int(30 + 80 * q), tuple(int(c * (1 - q)) for c in COL[k]), 3)
        if full and age >= 0:
            cv2.circle(lay, (int(XS[k]), BOT + 50), 15, COL[k], -1)
            cv2.line(lay, (int(XS[k]) - 7, BOT + 50), (int(XS[k]) - 2, BOT + 56), (255, 255, 255), 3)
            cv2.line(lay, (int(XS[k]) - 2, BOT + 56), (int(XS[k]) + 8, BOT + 42), (255, 255, 255), 3)
    # finale
    if t >= T_END and t - 1 / FPS < T_END:
        flash = 0.45
        for k in range(NT):
            for _ in range(4):
                sparks.append([XS[k] + rng.uniform(-TW / 2, TW / 2), rng.uniform(tops[k], BOT), rng.uniform(0.3, 1.2), rng.uniform(0, 6)])
    for x_, y_, life, ph in sparks:
        a_ = max(0.0, 1 - (t - T_END) / (life + 1.8))
        tw = (0.5 + 0.5 * np.sin(t * 12 + ph)) * a_
        if tw > 0.05:
            L_ = int(6 + 10 * tw); c_ = tuple(int(v * tw) for v in (255, 255, 255))
            cv2.line(lay, (int(x_ - L_), int(y_)), (int(x_ + L_), int(y_)), c_, 2)
            cv2.line(lay, (int(x_), int(y_ - L_)), (int(x_), int(y_ + L_)), c_, 2)
    if t >= T_END:   # spotlight ring on the last tube
        q = min(1.0, (t - T_END) / 0.4)
        cv2.rectangle(lay, (int(XS[LAST] - TW / 2 - 14), tops[LAST] - 14), (int(XS[LAST] + TW / 2 + 14), BOT + 14), tuple(int(c * q) for c in COL[LAST]), 5)
    flash *= 0.9
    img = glow(bg, lay, 0.45, 5)
    if SPOT and t >= T_SPOT:
        q = min(1.0, (t - T_SPOT) / 0.5)
        if t >= T_END:
            q *= max(0.0, 1 - (t - T_END) / 0.8)
        if q > 0:
            m = np.full((H, W), 1.0 - 0.6 * q, np.float32)
            for k in SPOT_K:
                x0, x1 = int(XS[k] - TW / 2 - 30), int(XS[k] + TW / 2 + 30)
                cone = np.array([(int(XS[k]) - 40, 0), (int(XS[k]) + 40, 0), (x1, BOT + 40), (x0, BOT + 40)], np.int32)
                cv2.fillPoly(m, [cone], 1.0)
            m = cv2.GaussianBlur(m, (0, 0), 18)
            img = (img.astype(np.float32) * m[:, :, None]).clip(0, 255).astype(np.uint8)
            beam = np.zeros_like(img)
            for k in SPOT_K:
                x0, x1 = int(XS[k] - TW / 2 - 30), int(XS[k] + TW / 2 + 30)
                cone = np.array([(int(XS[k]) - 40, 0), (int(XS[k]) + 40, 0), (x1, BOT + 40), (x0, BOT + 40)], np.int32)
                cv2.fillPoly(beam, [cone], (60, 60, 60))
            beam = cv2.GaussianBlur(beam, (0, 0), 14)
            img = cv2.addWeighted(img, 1.0, beam, 0.35 * q, 0)
    if t < T_END:
        put(img, '最後に満タンになるのは', 540, 165, 74)
        put(img, '何色のチューブ？', 540, 275, 84, (255, 226, 60), 1 + 0.04 * np.sin(t * 5))
        bump = 1.0
        for v in full_video:
            if 0 <= t - v < 0.35:
                bump = 1 + 0.35 * np.exp(-(t - v) * 10)
        put(img, f'満タン {nfull} / {NT}', 540, 1720, 80, (255, 255, 255), bump)
        rem = NT - nfull
        if 0 < rem <= 2:
            put(img, f'あと{rem}本…！', 540, 1830, 64, (255, 160, 120), 1 + 0.06 * np.sin(t * 9))
    else:
        s_ = 1 + 1.2 * np.exp(-(t - T_END) * 7)
        b_, g_, r_ = COL[LAST]
        put(img, f'{NAMES[LAST]}でした！', 540, 225, 92, (r_, g_, b_), s_)
        put(img, f'満タン {NT} / {NT}！', 540, 1720, 84, (255, 255, 255), s_)
        put(img, '予想は当たった？', 540, 1830, 60)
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
print('order', [NAMES[k] for k in order], 'LAST', NAMES[LAST], 'tallest', NAMES[int(np.argmax(cap))],
      'full_video', np.round(np.sort(full_video), 2))
