"""棚田に水を張る（非ボール型・「注いで満ちる＋どれが最後？」系の新型）。
山の斜面に段々の田んぼ（5段15枚）。てっぺんの田んぼに竹の樋から水を注ぎ続けると、
満タンになった田んぼからあふれた水が左右半分ずつ下の段の田んぼへ流れ落ちる。
田んぼの大きさ（＝満タンまでの水の量）がバラバラなので、最後に満タンになるのは一番下の端とは限らない。
0秒で一番上の田んぼがもう半分ほど水を張られ、5色の段々が全部見えている。
残り2枚になると残りの田んぼにスポットライト（シャンパンv3で58.6%だった演出）。
使い方: python gen/terrace.py SEED 出力.mp4 [--dur 26]
  SEED で田んぼの大きさ（最後の場所）・色の始まりが変わる。実行時に最後の田んぼの位置を表示する。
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
OUT = ARGS[1] if len(ARGS) > 1 else 'terrace.mp4'
rng = np.random.default_rng(SEED)
ROWS = 5
N = ROWS * (ROWS + 1) // 2
def idx(r, i): return r * (r + 1) // 2 + i
RC = [(r, i) for r in range(ROWS) for i in range(r + 1)]


def simulate(cap):
    dt = 0.002
    fill = np.zeros(N); full_t = np.full(N, np.inf)
    hs, hf, hi = [], [], []
    s = 0.0
    while np.isinf(full_t).any() and s < 200:
        inflow = np.zeros(N); inflow[0] = 1.0
        for r in range(ROWS):
            for i in range(r + 1):
                k = idx(r, i)
                if fill[k] >= cap[k] and r < ROWS - 1:
                    inflow[idx(r + 1, i)] += inflow[k] / 2; inflow[idx(r + 1, i + 1)] += inflow[k] / 2
        newly = (fill < cap) & (fill + inflow * dt >= cap)
        fill = np.minimum(cap, fill + inflow * dt)
        s += dt
        full_t[newly] = s
        if len(hs) == 0 or s - hs[-1] >= 0.01:
            hs.append(s); hf.append(fill / cap); hi.append(inflow.copy())
    hs.append(s); hf.append(fill / cap); hi.append(inflow.copy())
    return full_t, np.array(hs), np.array(hf), np.array(hi)


# 田んぼの大きさを決める：最後が一番下の両はしにならず、最後と最後から2番目に少し間があるものを選ぶ
for trial in range(80):
    cap = rng.uniform(0.55, 1.6, N)
    cap[0] = rng.uniform(0.7, 1.0)
    # 一番下の両はしは水が少ししか届かないので、小さい田んぼにする（大きいと必ず最後になる）
    for c in (idx(ROWS - 1, 0), idx(ROWS - 1, ROWS - 1)):
        cap[c] = rng.uniform(0.15, 0.35)
    # 下の段の内側に「大きな田んぼ」を1枚：大きいのが最後か、水が届きにくい端が最後か、で迷わせる
    cap[idx(ROWS - 1, int(rng.integers(1, ROWS - 1)))] = rng.uniform(2.0, 2.8)
    full_t, hist_s, hist, inflow_hist = simulate(cap)
    last = int(np.argmax(full_t))
    srt = np.sort(full_t)
    corner = last in (idx(ROWS - 1, 0), idx(ROWS - 1, ROWS - 1))
    if not corner and srt[-1] - srt[-2] > 0.03 * srt[-1] and np.all(np.diff(srt) > 0.004):
        break
S_END = full_t.max()
LAST = last
lr, li = RC[LAST]
print('last paddy: row', lr + 1, 'from top, index', li + 1, 'from left', '(trial', trial, ')')

# ---------------- timeline
LOOP_XF = 24
T_END = DUR - 4.0
uniq_all = np.unique(np.round(full_t, 3))
# 0秒で上の3段に水が入っていて、3色以上と流れが見えている状態から始める（PRE枚はもう満タン）
PRE = 4
s0 = uniq_all[PRE - 1] + 0.35 * (uniq_all[PRE] - uniq_all[PRE - 1])
uniq = uniq_all[PRE:]
nU = len(uniq)
w = np.array([0.93 ** j for j in range(nU - 1)])
tv = np.concatenate([[0], np.cumsum(w[:-1])])
tv = 0.55 + tv / tv[-1] * (T_END - 2.4 - 0.55)
tv = np.concatenate([tv, [T_END]])
KT = np.concatenate([[0.0], tv]); KS = np.concatenate([[s0], uniq])
def sim_time(t): return float(np.interp(t, KT, KS))
def state(t):
    sv = sim_time(min(t, T_END))
    j = min(len(hist_s) - 1, int(np.searchsorted(hist_s, sv)))
    return hist[j], inflow_hist[j]
full_video = {k: (float(np.interp(full_t[k], KS, KT)) if full_t[k] > s0 else -9.0) for k in range(N)}
evs = sorted(set(round(v, 3) for v in full_video.values() if v >= 0))

# ---------------- geometry
DXs = 200; PITCH = 190; Y0 = 640; D = 62
GROUND = 1590
pos = []
for k, (r, i) in enumerate(RC):
    cx = 540 + (i - r / 2) * DXs
    wd = 84 + 106 * (cap[k] - 0.15) / 2.65
    pos.append((cx, Y0 + r * PITCH, wd))
H0 = int(rng.integers(0, 6))
def rowcol(r):
    h = (H0 / 6 + 0.78 * r / (ROWS - 1)) % 1
    return hsv(h, 0.55, 1.0), hsv(h, 0.85, 0.85)

# 静止した背景：空のグラデーション・山・段の土手・空の田んぼ
yy = np.linspace(0, 1, H)[:, None]
sky_top = np.array([110, 60, 40], np.float32); sky_bot = np.array([200, 170, 120], np.float32)
base = np.zeros((H, W, 3), np.float32)
base[:] = (sky_top * (1 - yy) + sky_bot * yy)[:, None, :]
base = base.astype(np.uint8)
left = [(540 - (130 + r * DXs / 2 + 40), Y0 + r * PITCH - 40) for r in range(ROWS)]
right = [(540 + (130 + r * DXs / 2 + 40), Y0 + r * PITCH - 40) for r in range(ROWS)]
poly = [(0, GROUND), (0, left[-1][1] + 120)] + left[::-1] + right + [(W, right[-1][1] + 120), (W, GROUND)]
cv2.fillPoly(base, [np.array(poly, np.int32)], (52, 120, 74))
for r in range(ROWS):
    half = 130 + r * DXs / 2 + 40
    y = Y0 + r * PITCH
    cv2.rectangle(base, (int(540 - half), int(y + D + 6)), (int(540 + half), int(y + D + 26)), (40, 92, 58), -1)
    cv2.line(base, (int(540 - half), int(y - 40)), (int(540 + half), int(y - 40)), (80, 160, 100), 3)
cv2.rectangle(base, (0, GROUND), (W, H), (30, 44, 60), -1)
cv2.line(base, (0, GROUND), (W, GROUND), (60, 90, 110), 3)
def basin(cx, y, wd, top_frac=0.0):
    return np.array([(cx - wd / 2, y), (cx + wd / 2, y), (cx + wd / 2 - 16, y + D), (cx - wd / 2 + 16, y + D)], np.int32)
for k, (cx, y, wd) in enumerate(pos):
    cv2.fillPoly(base, [basin(cx, y, wd)], (40, 62, 92))
    cv2.polylines(base, [basin(cx, y, wd)], True, (70, 150, 110), 5)
# 竹の樋
cv2.line(base, (300, Y0 - 190), (540, Y0 - 110), (80, 170, 150), 26)
cv2.line(base, (300, Y0 - 190), (540, Y0 - 110), (60, 130, 110), 4)
for xb in (360, 440, 510):
    yb = int(Y0 - 190 + (xb - 300) * 80 / 240)
    cv2.line(base, (xb, yb - 13), (xb, yb + 13), (50, 110, 95), 3)

# ---------------- audio
au = Audio(SEED)
from scipy.signal import butter, lfilter
from scipy.io import wavfile
n = int(DUR * SR)
b, a = butter(2, [250 / (SR / 2), 1800 / (SR / 2)], 'band')
pour = lfilter(b, a, np.random.default_rng(5).normal(0, 1, n))
tt = np.arange(n) / SR
nstream = np.array([np.sum(state(x)[1] > 0) for x in np.arange(0, DUR, 0.1)])
envp = np.interp(tt, np.arange(0, DUR, 0.1), 0.05 + 0.006 * nstream) * (tt < T_END + 0.3)
envp = np.convolve(envp, np.ones(3000) / 3000, 'same')
au.add(pour * envp * (0.8 + 0.2 * np.sin(tt * 23) ** 2), 0, 0.5, 1.0)
PENT = [0, 2, 4, 7, 9]
for j, tv_ in enumerate(evs):
    if tv_ < 0.05:
        continue
    note = 330 * 2 ** ((PENT[j % 5] + 12 * (j // 5)) / 12 - 1)
    ks = [k for k in range(N) if abs(full_video[k] - tv_) < 0.002]
    pan = 0.5 + 0.35 * np.clip((np.mean([pos[k][0] for k in ks]) - 540) / 500, -1, 1)
    au.add(au.pluck(note, decay=6, dur=0.9, bright=0.5), tv_, pan, 0.32)
    au.add(au.pluck(note * 1.5, decay=10, dur=0.5, bright=0.2), tv_ + 0.02, 1 - pan, 0.1)
au.riser(T_END, 2.4, 0.45)
au.add(au.smash(3), T_END, 0.5, 0.6)
for j, m in enumerate((1, 1.25, 1.5, 2, 2.5)):
    au.add(au.pluck(440 * m, decay=1.3, dur=3), T_END + 0.1 + 0.07 * j, 0.3 + 0.1 * j, 0.22)
outw = np.tanh(np.stack([au.L[:n], au.R[:n]], 1) * 1.3) * 0.92
fd = int(0.4 * SR); outw[-fd:] *= np.linspace(1, 0.3, fd)[:, None]
wavfile.write(OUT + '.wav', SR, (outw * 32767).astype(np.int16))

# ---------------- video
enc = Enc(OUT + '.v.mp4')
first = None
LIMIT = int(os.environ.get('FRAMES', NF))
ONLY = os.environ.get('ONLY')  # 例: ONLY=0,600,1300 で指定フレームだけPNG出力（確認用）
ONLY = set(int(v) for v in ONLY.split(',')) if ONLY else None
sparks = []
blk = np.zeros((H, W, 3), np.uint8)
frames = range(min(NF, LIMIT)) if ONLY is None else sorted(ONLY)
for f in frames:
    t = f / FPS
    fl, infl = state(t)
    img = base.copy()
    lay = blk.copy()
    pour_on = t < T_END
    sfade = 1.0 if pour_on else max(0.0, 1 - (t - T_END) / 0.6)
    c0 = rowcol(0)[0]
    if sfade > 0:
        th = int(9 * sfade) + 1
        cv2.line(img, (540, Y0 - 110), (540, Y0 + 20), (230, 220, 200), th)
        ph = (t * 3) % 1
        cv2.line(img, (540, int(Y0 - 110 + 130 * ph)), (540, int(Y0 - 100 + 130 * ph)), (255, 255, 255), max(1, th - 3))
    for k, (cx, y, wd) in enumerate(pos):
        r, i = RC[k]
        lt, dk = rowcol(r)
        h_ = D * min(1.0, fl[k])
        if h_ > 1:
            ytop = y + D - h_
            # 台形の中の水
            frac = (ytop - y) / D
            xl = cx - wd / 2 + 16 * frac; xr = cx + wd / 2 - 16 * frac
            wp = np.array([(xl, ytop), (xr, ytop), (cx + wd / 2 - 16, y + D), (cx - wd / 2 + 16, y + D)], np.int32)
            cv2.fillPoly(img, [wp], dk)
            cv2.line(img, (int(xl + 3), int(ytop + 2)), (int(xr - 3), int(ytop + 2)), lt, 5)
            # さざ波のきらめき
            for q in range(3):
                xs = xl + (xr - xl) * ((q * 0.33 + t * 0.15 + k * 0.17) % 1)
                ys = ytop + 8 + 10 * q
                if ys < y + D - 4:
                    cv2.line(img, (int(xs - 10), int(ys)), (int(xs + 10), int(ys)), lt, 2)
        age = t - full_video[k]
        cv2.polylines(img, [basin(cx, y, wd)], True, (255, 255, 255) if 0 <= age < 0.45 else (70, 150, 110), 5)
        if 0 <= age < 0.6:
            q = age / 0.6
            cv2.ellipse(lay, (int(cx), int(y + D / 2)), (int(wd * (0.5 + 0.4 * q)), int(D * (0.7 + 0.6 * q))), 0, 0, 360, tuple(int(c * (1 - q)) for c in lt), 3)
        # あふれた水が左右の下の田んぼへ
        if fl[k] >= 1.0 and infl[k] > 0 and sfade > 0:
            thick = max(3, min(9, int(2 + 7 * infl[k])))
            for sgn in (-1, 1):
                x1 = cx + sgn * (wd / 2 - 2); y1 = y + 2
                if r < ROWS - 1:
                    x2 = cx + sgn * DXs / 2; y2 = y + PITCH + 8
                else:
                    x2 = x1 + sgn * 40; y2 = GROUND
                ctrl = (x1 + sgn * 30, y1 + 20)
                pts = []
                for u in np.linspace(0, 1, 14):
                    px = (1 - u) ** 2 * x1 + 2 * (1 - u) * u * ctrl[0] + u ** 2 * x2
                    py = (1 - u) ** 2 * y1 + 2 * (1 - u) * u * ctrl[1] + u ** 2 * y2
                    pts.append((px, py))
                col = tuple(int(c * sfade) for c in lt)
                cv2.polylines(img, [np.array(pts, np.int32)], False, col, thick)
                ph = (t * 2.5 + k * 0.37 + (sgn > 0) * 0.5) % 1
                j0 = int(ph * 12)
                cv2.line(img, tuple(int(v) for v in pts[j0]), tuple(int(v) for v in pts[j0 + 1]), (255, 255, 255), max(2, thick - 3))
    # フィナーレ
    if t >= T_END and not sparks:
        for k, (cx, y, wd) in enumerate(pos):
            for _ in range(3):
                sparks.append([cx + rng.uniform(-wd / 2, wd / 2), y + rng.uniform(0, D), rng.uniform(0.3, 1.2), rng.uniform(0, 6)])
    for sp in sparks:
        x_, y_, life, ph = sp
        a_ = max(0.0, 1 - (t - T_END) / (life + 1.8))
        tw = (0.5 + 0.5 * np.sin(t * 12 + ph)) * a_
        if tw > 0.05:
            L_ = int(6 + 10 * tw)
            c_ = tuple(int(v * tw) for v in (255, 255, 255))
            cv2.line(lay, (int(x_ - L_), int(y_)), (int(x_ + L_), int(y_)), c_, 2)
            cv2.line(lay, (int(x_), int(y_ - L_)), (int(x_), int(y_ + L_)), c_, 2)
    img = glow(img, lay, 0.6, 5)
    nfull = int(np.sum(fl >= 1.0))
    rem = N - nfull
    if t < T_END and 0 < rem <= 2:
        rem_k = [k for k in range(N) if fl[k] < 1.0]
        a_ = min(1.0, max(0.0, (t - evs[-2]) / 0.5))
        mk = np.zeros((H, W), np.float32)
        for k in rem_k:
            cx, y, wd = pos[k]
            cone = np.array([[cx - 30, 0], [cx + 30, 0], [cx + wd * 0.9, y + D + 30], [cx - wd * 0.9, y + D + 30]], np.int32)
            cv2.fillPoly(mk, [cone], 0.35)
            cv2.ellipse(mk, (int(cx), int(y + D / 2)), (int(wd * 0.85), int(D * 1.6)), 0, 0, 360, 1.0, -1)
        mk = np.clip(cv2.GaussianBlur(mk, (0, 0), 25) * 1.4, 0, 1)
        dim = 1 - a_ * 0.62 * (1 - mk)
        img = (img.astype(np.float32) * dim[:, :, None]).clip(0, 255).astype(np.uint8)
    if t < T_END:
        put(img, '最後に満タンになる', 540, 170, 74)
        put(img, '田んぼはどれ？', 540, 280, 84, (255, 226, 60), 1 + 0.04 * np.sin(t * 5))
        bump = 1.0
        for v in evs:
            if 0 <= t - v < 0.35:
                bump = 1 + 0.35 * np.exp(-(t - v) * 10)
        put(img, f'満タン {nfull} / {N}', 540, 1700, 80, (255, 255, 255), bump)
        if 0 < rem <= 2:
            put(img, f'あと{rem}枚…！', 540, 1820, 64, (255, 160, 120), 1 + 0.06 * np.sin(t * 9))
    else:
        s_ = 1 + 1.2 * np.exp(-(t - T_END) * 7)
        put(img, '最後はここでした！', 540, 225, 80, (255, 226, 60), s_)
        cx, y, wd = pos[LAST]
        bob = 12 * np.sin((t - T_END) * 8)
        tip_y = int(y - 30 + bob)
        tri = np.array([(cx, tip_y), (cx - 34, tip_y - 56), (cx + 34, tip_y - 56)], np.int32)
        cv2.fillPoly(img, [tri], (60, 226, 255)); cv2.polylines(img, [tri], True, (0, 0, 0), 4)
        put(img, f'満タン {N} / {N}！', 540, 1700, 84, (255, 255, 255), s_)
        put(img, '予想は当たった？', 540, 1820, 60)
    if ONLY is not None:
        cv2.imwrite(f'{OUT}.f{f}.png', img)
        continue
    if f == 0:
        first = img.copy()
    if f >= NF - LOOP_XF:
        k2 = (f - (NF - LOOP_XF)) / LOOP_XF
        img = cv2.addWeighted(img, 1 - k2, first, k2, 0)
    enc.write(img)
enc.close()
if ONLY is None:
    mux(OUT + '.v.mp4', OUT + '.wav', OUT)
for p in (OUT + '.v.mp4', OUT + '.wav'):
    if os.path.exists(p):
        os.remove(p)
print('T_END', round(T_END, 2), 'unique events', nU, 'S_END', round(S_END, 2))
