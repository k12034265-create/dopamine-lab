"""棒で輪郭を埋める（非ボール型・「器が見えている＋埋まり具合が見える＋素材そのものが形になる」）。
斜め上から見た板に、形（クリスマスツリー・家）の穴が0秒から全部見えている。
色つきの棒が上から1本ずつストンと落ちて穴に刺さり、だんだん加速。下に「○ / N本」。
最後の1本（てっぺん）だけ穴の上で止まって「あと1本…！」→ストン→全部の棒が光って形が完成。
（外部「121 candy rods fill every hole of the circle」6.6万・「43 square rods build an arrow」8.8万・
 「A rainbow house fills up one soft rod at a time」1.4万 の型を、自前の絵・音で作り直したもの）
使い方: python gen/rods.py SEED 出力.mp4 [--pic tree|house] [--dur 26]
  SEED は棒が落ちる順番と飾りの色を変える。環境変数 FRAMES で途中までだけ描ける（テスト用）。
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
ARGS = sys.argv[1:]
DUR_ = 26.0
PIC = 'tree'
if '--dur' in ARGS:
    _i = ARGS.index('--dur'); DUR_ = float(ARGS[_i + 1]); del ARGS[_i:_i + 2]
if '--pic' in ARGS:
    _i = ARGS.index('--pic'); PIC = ARGS[_i + 1]; del ARGS[_i:_i + 2]
import lib
lib.DUR = DUR_; lib.NF = int(DUR_ * 60)
from lib import *
DUR = lib.DUR; NF = lib.NF

SEED = int(ARGS[0]) if len(ARGS) > 0 else 1
OUT = ARGS[1] if len(ARGS) > 1 else 'rods.mp4'
rng = np.random.default_rng(SEED)

MASKS = {
    'tree': ([
        '......Y......',
        '.....YYY.....',
        '......G......',
        '.....GGG.....',
        '....GGGGG....',
        '.....GGG.....',
        '....GGGGG....',
        '...GGGGGGG...',
        '....GGGGG....',
        '...GGGGGGG...',
        '..GGGGGGGGG..',
        '.GGGGGGGGGGG.',
        'GGGGGGGGGGGGG',
        '.....TTT.....',
        '.....TTT.....',
    ], 'クリスマスツリー'),
    'house': ([
        '......R......',
        '.....RRR..C..',
        '....RRRRR.C..',
        '...RRRRRRRC..',
        '..RRRRRRRRR..',
        '.RRRRRRRRRRR.',
        'RRRRRRRRRRRRR',
        '.WWWWWWWWWWW.',
        '.WBBWWWWWBBW.',
        '.WBBWWWWWBBW.',
        '.WWWWDDDWWWW.',
        '.WWWWDDDWWWW.',
        '.WWWWDDDWWWW.',
    ], '家'),
}
ROWS, NAME = MASKS[PIC]
NR, NC = len(ROWS), len(ROWS[0])

def base_col(ch, r, c):
    if ch == 'Y': return hsv(0.14, 0.85, 1.0)
    if ch == 'T': return hsv(0.07, 0.75, 0.55)
    if ch == 'G':
        if rng.random() < 0.16:   # ornaments
            return [hsv(0.0, 0.85, 1.0), hsv(0.12, 0.8, 1.0), hsv(0.58, 0.7, 1.0), hsv(0.85, 0.5, 1.0)][rng.integers(4)]
        return hsv(0.33 + 0.03 * np.sin(r * 1.7 + c), 0.75, 0.55 + 0.25 * (r / NR))
    if ch == 'R': return hsv(0.0 + 0.02 * ((r + c) % 2), 0.8, 0.9)
    if ch == 'C': return hsv(0.05, 0.6, 0.6)
    if ch == 'W': return hsv(0.11, 0.25, 1.0)
    if ch == 'B': return hsv(0.55, 0.6, 1.0)
    if ch == 'D': return hsv(0.06, 0.7, 0.6)
    return (255, 255, 255)

# ---------------- geometry (board seen from above at an angle)
S = 74                    # hole spacing
K = 0.74                  # vertical squash
CX = 540
GH = (NR - 1) * S * K
BY = 1020 - GH / 2        # y of back row
RR = int(S * 0.30)        # rod radius
RH = int(S * 0.62)        # visible rod height above board
cells = []
for r in range(NR):
    for c in range(NC):
        ch = ROWS[r][c]
        if ch != '.':
            cells.append((r, c, CX + (c - (NC - 1) / 2) * S, BY + r * S * K, base_col(ch, r, c)))
N = len(cells)

# order: bottom (front) row first, jitter so rows overlap; the very top cell is last
key = np.array([r + rng.uniform(0, 2.2) for r, *_ in cells])
top_i = min(range(N), key=lambda i: (cells[i][0], abs(cells[i][1] - (NC - 1) / 2)))
key[top_i] = -1e9
order = list(np.argsort(-key))     # largest key = front row first
order.remove(top_i); order.append(top_i)

T0, T1 = -4.0, 18.6
FALL = 0.42
HOV0, HOV1 = 18.9, 20.7          # last rod hovers
T_END = HOV1 + FALL * 0.9         # last rod lands
land = np.zeros(N)
for j, i in enumerate(order[:-1]):
    u = j / (N - 2)
    land[i] = T0 + (T1 - T0) * u ** 0.6
land[top_i] = T_END
LOOP_XF = 24
DROP = 440

# ---------------- audio
au = Audio(SEED)
PENTA = [0, 2, 4, 7, 9]
def note(k):
    return 392.0 * 2 ** ((PENTA[k % 5] + 12 * (k // 5)) / 12)
tt = np.arange(int(0.06 * SR)) / SR
b_, a_ = butter(2, [700 / (SR / 2), 3500 / (SR / 2)], 'band')
tok = lfilter(b_, a_, au.rng.normal(0, 1, len(tt))) * np.exp(-tt * 70)
for i in range(N):
    tl = land[i]
    if tl < 0 or i == top_i:
        continue
    r, c = cells[i][0], cells[i][1]
    k = (NR - 1 - r) // 2 + (c % 3)
    au.add(au.pluck(note(k), decay=18, dur=0.35, bright=0.5), tl, 0.25 + 0.5 * c / (NC - 1), 0.16)
    au.add(tok, tl, 0.5, 0.35)
au.beat(100, lambda t: min(1.0, 0.25 + t / 20), 0.0, HOV0)
au.riser(T_END, 2.2, 0.8)
au.add(au.smash(4), T_END, 0.5, 0.9)
for j, n_ in enumerate([0, 2, 4, 5, 7, 9, 10]):
    au.add(au.pluck(note(n_ + 3), decay=5, dur=1.4, bright=0.4), T_END + 0.06 * j, 0.3 + 0.07 * j, 0.25)
au.save(OUT + '.wav')

# ---------------- static board
bg = make_bg(1000, (40, 20, 34))
bx0, bx1 = CX - (NC / 2 + 0.6) * S, CX + (NC / 2 + 0.6) * S
byt, byb = BY - S * K * 1.2, BY + GH + S * K * 1.2
dep = 46
cv2.fillPoly(bg, [np.array([(bx0, byb), (bx1, byb), (bx1, byb + dep), (bx0, byb + dep)], np.int32)], (120, 150, 190))
cv2.fillPoly(bg, [np.array([(bx0 + 30, byt), (bx1 - 30, byt), (bx1, byb), (bx0, byb)], np.int32)], (175, 205, 235))
for r, c, x, y, col in cells:
    cv2.ellipse(bg, (int(x), int(y)), (RR + 5, int((RR + 5) * K)), 0, 0, 360, (130, 160, 195), -1, cv2.LINE_AA)
    cv2.ellipse(bg, (int(x), int(y)), (RR + 1, int((RR + 1) * K)), 0, 0, 360, (40, 40, 52), -1, cv2.LINE_AA)
    # faint colour hint of what goes there (outline is visible from 0s)
    cv2.ellipse(bg, (int(x), int(y) + 2), (RR - 9, int((RR - 9) * K)), 0, 0, 360, tuple(int(v * 0.28 + 30) for v in col), -1, cv2.LINE_AA)

def shade(col, m):
    return tuple(int(min(255, max(0, v * m))) for v in col)

def rod(img, x, yb, col, lit=0.0):
    """cylinder standing with its bottom centre at (x, yb)"""
    x = int(x); yb = int(yb); yt = yb - RH
    ry = int(RR * K)
    c = shade(col, 1 + lit)
    cv2.ellipse(img, (x, yb), (RR, ry), 0, 0, 180, shade(c, 0.7), -1, cv2.LINE_AA)
    cv2.rectangle(img, (x - RR, yt), (x + RR, yb), shade(c, 0.8), -1)
    cv2.rectangle(img, (x - RR // 3, yt), (x + RR // 2, yb), shade(c, 0.95), -1)
    cv2.rectangle(img, (x - RR // 2, yt + 4), (x - RR // 2 + 5, yb - 4), shade(c, 1.35), -1)
    cv2.ellipse(img, (x, yt), (RR, ry), 0, 0, 360, shade(c, 1.2), -1, cv2.LINE_AA)
    cv2.ellipse(img, (x - 4, yt - 2), (RR // 2, ry // 2), 0, 0, 360, shade(c, 1.45), -1, cv2.LINE_AA)

enc = Enc(OUT + '.v.mp4')
first = None; flash = 0.0; sparks = []
LIMIT = int(os.environ.get('FRAMES', NF))
by_row = sorted(range(N), key=lambda i: cells[i][3])
lx, ly = cells[top_i][2], cells[top_i][3]
for f in range(min(NF, LIMIT)):
    t = f / FPS
    img = bg.copy()
    nland = int(np.sum(land <= t))
    # shadow of the hovering last rod
    for i in by_row:
        r, c, x, y, col = cells[i]
        tl = land[i]
        if i == top_i and HOV0 - FALL <= t < T_END:
            if t < HOV0:          # comes in, stops above the hole
                p = (t - (HOV0 - FALL)) / FALL
                yy = y - 200 - (DROP - 200) * (1 - p) ** 2
            elif t < HOV1:
                yy = y - 200 + 10 * np.sin((t - HOV0) * 7)
            else:
                p = (t - HOV1) / (T_END - HOV1)
                yy = y - 200 * (1 - p ** 2)
            cv2.ellipse(img, (int(x), int(y)), (RR, int(RR * K)), 0, 0, 360, (20, 20, 28), -1, cv2.LINE_AA)
            rod(img, x, yy, col, 0.15 + 0.15 * np.sin(t * 10))
            continue
        if t < tl - FALL:
            continue
        if t < tl:
            p = (t - (tl - FALL)) / FALL
            rod(img, x, y - DROP * (1 - p ** 2), col)
        else:
            a = t - tl
            lit = 0.5 * np.exp(-a * 9)
            if t >= T_END:   # finale: wave of light from the last rod
                d = np.hypot(x - lx, (y - ly) / K) / S
                ph = (t - T_END) * 9 - d
                if 0 < ph < 3:
                    lit += 0.55 * np.sin(ph / 3 * np.pi)
            bounce = 5 * np.exp(-a * 14) * np.sin(a * 40)
            rod(img, x, y - bounce, col, lit)
    if t >= T_END and t - 1 / FPS < T_END:
        flash = 0.4
        for _ in range(40):
            i = rng.integers(N)
            sparks.append([cells[i][2] + rng.uniform(-30, 30), cells[i][3] - RH + rng.uniform(-30, 20), rng.uniform(0.4, 1.4), rng.uniform(0, 6)])
    for x_, y_, life, ph in sparks:
        a_ = max(0.0, 1 - (t - T_END) / (life + 1.8))
        tw = (0.5 + 0.5 * np.sin(t * 12 + ph)) * a_
        if tw > 0.05:
            L_ = int(6 + 12 * tw); c_ = tuple(int(v * tw) for v in (255, 255, 255))
            cv2.line(img, (int(x_ - L_), int(y_)), (int(x_ + L_), int(y_)), c_, 2)
            cv2.line(img, (int(x_), int(y_ - L_)), (int(x_), int(y_ + L_)), c_, 2)
    flash *= 0.9
    if t < T_END:
        put(img, f'穴は{N}個', 540, 190, 78)
        put(img, '全部ぴったり埋まる？', 540, 300, 82, (255, 226, 60), 1 + 0.04 * np.sin(t * 5))
        bump = 1.0
        for i in range(N):
            if 0 <= t - land[i] < 0.12:
                bump = 1.12
        put(img, f'{nland} / {N}本', 540, 1690, 84, (255, 255, 255), bump)
        if t >= HOV0 - FALL:
            put(img, 'あと1本…！', 540, 1810, 70, (255, 160, 120), 1 + 0.07 * np.sin(t * 9))
    else:
        s_ = 1 + 1.2 * np.exp(-(t - T_END) * 7)
        put(img, 'ぴったり全部埋まった！', 540, 210, 82, (255, 226, 60), s_)
        put(img, f'{N} / {N}本！', 540, 1690, 88, (255, 255, 255), s_)
        put(img, f'{NAME}の完成！', 540, 1810, 66, (255, 255, 255), min(1.0, (t - T_END) * 3 + 0.01))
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
print('pic', PIC, 'holes', N, 'landed at 0s', int(np.sum(land <= 0)), 'last lands', round(T_END, 2))
