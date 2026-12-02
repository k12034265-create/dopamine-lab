"""Original procedural pictures for reveal-type videos. pic(name, w, h) -> float32 (h,w,3) RGB in 0..1"""
import numpy as np, colorsys

TITLES = {'sunset': '夕焼けの海', 'stars': '星空', 'fireworks': '花火', 'fuji': '富士山', 'snowman': '雪だるま', 'tulips': 'チューリップ畑', 'wave': '大波と富士', 'xmastree': 'クリスマスツリー', 'momiji': '紅葉と鳥居', 'heart': 'しま模様のハート', 'balloons': '気球と街並み', 'sandcastle': '砂のお城', 'pyramid': '砂のピラミッド'}

MASKS = {}  # 形の輪郭（sand.py --ghost 用）。pic() が対応する絵だけ入れる


def _hsv(h, s, v):
    return np.array(colorsys.hsv_to_rgb(h % 1, s, v), np.float32)


def pic(name, w, h, seed=0):
    rng = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    u = (xx + 0.5) / w; v = (yy + 0.5) / h
    img = np.zeros((h, w, 3), np.float32)
    if name == 'sunset':
        for y in range(h):
            vv = (y + 0.5) / h
            img[y] = colorsys.hsv_to_rgb((0.74 + 0.36 * (vv / 0.55) ** 1.3) % 1, 0.75, 0.55 + 0.45 * min(1, vv / 0.55)) if vv < 0.55 else colorsys.hsv_to_rgb(0.6, 0.8, 0.45 - 0.25 * (vv - 0.55) / 0.45)
        d = np.hypot((u - 0.5) * w, (v - 0.47) * h) / max(w, h)
        img[(d < 0.13) & (v < 0.55)] = (1.0, 0.8, 0.35)
        refl = (v >= 0.55) & (np.abs(u - 0.5) < 0.25 * (1 - (v - 0.55) / 0.45)) & ((yy.astype(int) % 3) != 0)
        img[refl] = (1.0, 0.65, 0.3)
        hm = 0.55 - (0.08 + 0.06 * np.sin(u * 15) + 0.04 * np.sin(u * 5 + 1)) * np.where((u < 0.32) | (u > 0.68), 1, 0.25)
        img[(v > hm) & (v < 0.55)] = (0.12, 0.08, 0.2)
    elif name == 'stars':
        top = np.array([0.03, 0.03, 0.12]); bot = np.array([0.12, 0.08, 0.35])
        img[:] = top + (bot - top) * v[..., None]
        # milky band
        band = np.exp(-((v - (0.15 + 0.5 * u)) ** 2) / 0.006)
        img += band[..., None] * np.array([0.25, 0.18, 0.4])
        n = int(w * h * 0.025)
        sx, sy = rng.integers(0, w, n), rng.integers(0, int(h * 0.75), n)
        b = rng.uniform(0.6, 1.0, n)
        for x, y, bb in zip(sx, sy, b):
            img[y, x] = (bb, bb, min(1, bb + 0.1))
        # crescent moon
        d1 = np.hypot((u - 0.75) * w, (v - 0.16) * h) / w
        d2 = np.hypot((u - 0.79) * w, (v - 0.14) * h) / w
        img[(d1 < 0.09) & (d2 > 0.085)] = (1.0, 0.95, 0.7)
        # hills + tiny house with lit window
        hill = 0.78 - 0.06 * np.sin(u * 6 + 0.5) - 0.03 * np.sin(u * 17)
        img[v > hill] = (0.04, 0.06, 0.1)
        hx = (u > 0.2) & (u < 0.32) & (v > 0.72) & (v < 0.8)
        img[hx] = (0.1, 0.08, 0.12)
        img[(u > 0.24) & (u < 0.28) & (v > 0.745) & (v < 0.77)] = (1.0, 0.8, 0.3)
    elif name == 'fireworks':
        img[:] = np.array([0.02, 0.02, 0.08]) + np.array([0.08, 0.03, 0.15]) * v[..., None]
        bursts = [(0.3, 0.25, 0.2, 0.95), (0.7, 0.2, 0.17, 0.55), (0.52, 0.45, 0.22, 0.12), (0.2, 0.55, 0.13, 0.33), (0.82, 0.48, 0.14, 0.78)]
        for bx, by, br, hue in bursts:
            dx = (u - bx) * w; dy = (v - by) * h; r = np.hypot(dx, dy) / w
            ang = np.arctan2(dy, dx)
            rays = (np.cos(ang * 18) > 0.55) & (r < br) & (r > br * 0.15)
            ring = np.abs(r - br * 0.9) < br * 0.07
            m = rays | ring
            img[m] = _hsv(hue, 0.7, 1.0)
            img[r < br * 0.12] = _hsv(hue, 0.3, 1.0)
        # city skyline
        sky = np.zeros(w)
        x = 0
        while x < w:
            bw = rng.integers(max(2, w // 22), max(3, w // 9)); bh = rng.uniform(0.08, 0.22)
            sky[x:x + bw] = bh; x += bw
        img[v > 1 - sky[None, :]] = (0.06, 0.05, 0.1)
        win = (v > 1 - sky[None, :] + 0.02) & ((xx.astype(int) % 3) == 1) & ((yy.astype(int) % 4) == 1)
        img[win] = (0.9, 0.75, 0.35)
    elif name == 'fuji':
        top = np.array([0.25, 0.55, 0.95]); bot = np.array([0.75, 0.88, 1.0])
        img[:] = top + (bot - top) * np.clip(v / 0.6, 0, 1)[..., None]
        d = np.hypot((u - 0.78) * w, (v - 0.14) * h) / w
        img[d < 0.07] = (1.0, 0.75, 0.3)
        peak = 0.28
        slope = np.abs(u - 0.5) * 1.1
        mtn = v > peak + slope ** 1.15
        img[mtn] = (0.25, 0.32, 0.55)
        img[mtn & (v < peak + 0.12) & (v < peak + slope ** 1.15 + 0.06 + 0.03 * np.sin(u * 60))] = (0.97, 0.97, 1.0)
        img[v > 0.74] = (0.2, 0.45, 0.25)
        lake = v > 0.82
        img[lake] = (0.2, 0.4, 0.75)
        img[lake & ((yy.astype(int) % 3) == 0)] = (0.4, 0.6, 0.9)
    elif name == 'snowman':
        top = np.array([0.04, 0.07, 0.25]); bot = np.array([0.18, 0.3, 0.6])
        img[:] = top + (bot - top) * np.clip(v / 0.8, 0, 1)[..., None]
        # moon top-left
        dm = np.hypot((u - 0.18) * w, (v - 0.1) * h) / w
        img[dm < 0.1] = (1.0, 0.88, 0.45)
        # falling snow
        n = max(4, int(w * h * 0.03))
        sx, sy = rng.integers(0, w, n), rng.integers(0, int(h * 0.8), n)
        for x, y in zip(sx, sy):
            img[y, x] = (0.75, 0.82, 0.95)
        ar = h / w
        # ground
        gnd = v > 0.82 - 0.03 * np.sin(u * 5)
        img[gnd] = (0.78, 0.84, 0.95)
        img[gnd & (v > 0.92)] = (0.62, 0.72, 0.9)
        # arms (sticks)
        for sgn in (-1, 1):
            arm = (np.abs((v - 0.6) + 0.55 * sgn * (u - 0.5) / ar * ar * 0.9 + 0.0) < 0.018 * ar) & (np.abs(u - 0.5) > 0.22) & (np.abs(u - 0.5) < 0.44) & (v < 0.62) & (v > 0.42)
            img[arm] = (0.45, 0.28, 0.12)
        snow = np.array([0.9, 0.93, 0.98]); shade = np.array([0.65, 0.74, 0.92])
        def ball(cx, cy, r):
            d = np.hypot(u - cx, (v - cy) * ar)
            m = d < r
            # light from upper-left: right/bottom side shaded
            sh = ((u - cx) * 0.7 + (v - cy) * ar * 0.7) / r > 0.45
            img[m] = snow; img[m & sh] = shade
            return m
        ball(0.5, 0.72, 0.29)
        ball(0.5, 0.45, 0.2)
        hy = 0.45 - 0.2 / ar
        # hat
        img[(np.abs(u - 0.5) < 0.17) & (v > hy - 0.03) & (v < hy + 0.01)] = (0.12, 0.1, 0.16)
        img[(np.abs(u - 0.5) < 0.11) & (v > hy - 0.15) & (v <= hy - 0.03)] = (0.12, 0.1, 0.16)
        img[(np.abs(u - 0.5) < 0.11) & (v > hy - 0.06) & (v <= hy - 0.03)] = (0.85, 0.15, 0.2)
        # eyes, carrot nose
        for ex in (0.42, 0.58):
            img[(np.abs(u - ex) < 0.035) & (np.abs(v - 0.42) < 0.02)] = (0.08, 0.08, 0.12)
        img[(u > 0.5) & (u < 0.64) & (np.abs(v - 0.475) < 0.022 * (1 - (u - 0.5) / 0.16) + 0.006)] = (1.0, 0.5, 0.1)
        # scarf
        ny = 0.45 + 0.2 / ar
        img[(np.abs(u - 0.5) < 0.2) & (np.abs(v - ny) < 0.028)] = (0.9, 0.15, 0.2)
        img[(u > 0.54) & (u < 0.63) & (v > ny) & (v < ny + 0.12)] = (0.9, 0.15, 0.2)
        # buttons
        for by in (0.66, 0.74, 0.82):
            img[(np.abs(u - 0.5) < 0.035) & (np.abs(v - by) < 0.018)] = (0.15, 0.12, 0.18)
    elif name == 'tulips':
        ar = h / w
        top = np.array([0.18, 0.42, 0.85]); bot = np.array([0.55, 0.75, 0.95])
        img[:] = top + (bot - top) * np.clip(v / 0.45, 0, 1)[..., None]
        ds = np.hypot((u - 0.22) * w, (v - 0.12) * h) / w
        img[ds < 0.09] = (1.0, 0.82, 0.25)
        for cx, cy, r in ((0.68, 0.16, 0.07), (0.78, 0.15, 0.06), (0.73, 0.12, 0.06)):
            img[np.hypot(u - cx, (v - cy) * ar) < r] = (0.92, 0.94, 0.98)
        # hills
        img[v > 0.42 + 0.04 * np.sin(u * 4 + 1)] = (0.3, 0.6, 0.3)
        img[v > 0.47 + 0.03 * np.sin(u * 6)] = (0.22, 0.5, 0.25)
        # flower rows in the distance
        rowcols = [(0.95, 0.25, 0.3), (1.0, 0.8, 0.2), (0.95, 0.45, 0.7), (0.65, 0.35, 0.85), (1.0, 0.55, 0.2)]
        for k in range(5):
            y0 = 0.5 + k * 0.045
            band = (v > y0) & (v < y0 + 0.022 + k * 0.004) & ((np.floor(u * (40 - k * 5)) % 2) == 0)
            img[band] = rowcols[k]
        img[v > 0.74] = (0.18, 0.42, 0.2)
        # big tulips in front
        cols = [(0.95, 0.2, 0.25), (1.0, 0.78, 0.15), (0.95, 0.4, 0.68), (0.95, 0.2, 0.25), (0.6, 0.3, 0.85)]
        for k, cx in enumerate((0.12, 0.31, 0.5, 0.69, 0.88)):
            cy = 0.76 + (0.03 if k % 2 else 0.0)
            img[(np.abs(u - cx) < 0.018) & (v > cy) & (v < 1.0)] = (0.15, 0.55, 0.2)
            leaf = (np.abs((u - cx) - 0.6 * (v - 0.92) * (1 if k % 2 else -1) / ar * 0) < 0.06 * (1 - np.abs(v - 0.9) / 0.06)) & (np.abs(v - 0.9) < 0.06) & (np.abs(u - cx) > 0.015)
            img[leaf] = (0.2, 0.62, 0.25)
            head = (((u - cx) / 0.075) ** 2 + ((v - (cy - 0.05)) / 0.05) ** 2 < 1) & (v > cy - 0.075) | ((np.abs(u - cx) < 0.072) & (v > cy - 0.08) & (v <= cy - 0.05))
            img[head] = cols[k]
            for px in (-0.05, 0.0, 0.05):
                tip = (np.abs(u - (cx + px)) < 0.022 * np.clip((v - (cy - 0.11)) / 0.035, 0, 1)) & (v > cy - 0.11) & (v <= cy - 0.075)
                img[tip] = cols[k]
            img[head & (u > cx + 0.035)] = np.array(cols[k]) * 0.78
    elif name == 'wave':
        # 大波と富士（北斎の大波風の自作構図）
        ar = h / w
        X = u; Y = v * ar
        top = np.array([0.80, 0.62, 0.38]); bot = np.array([0.90, 0.76, 0.52])
        img[:] = top + (bot - top) * np.clip(v / 0.75, 0, 1)[..., None]
        sl = 0.80 * ar
        # far Fuji (right, small)
        fx = 0.84
        fuji = (Y < sl) & (Y > sl - 0.15) & (np.abs(X - fx) < (Y - (sl - 0.15)) * 1.5 + 0.01)
        img[fuji] = (0.25, 0.32, 0.52)
        img[fuji & (Y < sl - 0.10)] = (0.97, 0.97, 0.95)
        # sea with small waves
        img[Y > sl + 0.012 * np.sin(X * 25)] = (0.12, 0.22, 0.45)
        for cx in (0.70, 0.90):
            d = np.hypot(X - cx, Y - (sl + 0.07)); r = 0.08
            img[(d < r) & (Y < sl + 0.07)] = (0.18, 0.32, 0.6)
            img[(np.abs(d - r) < 0.012) & (Y < sl + 0.05)] = (0.97, 0.97, 0.93)
        # big wave: outer disc minus curl
        c1x, c1y, r1 = 0.36, 0.60 * ar, 0.42
        c2x, c2y, r2 = 0.50, 0.58 * ar, 0.21
        d1 = np.hypot(X - c1x, Y - c1y); d2 = np.hypot(X - c2x, Y - c2y)
        curl = (d2 < r2) & (Y < c2y + r2 * 0.4)
        body = ((d1 < r1) | ((Y > c1y) & (X < c1x + r1))) & ~curl
        img[body] = (0.10, 0.20, 0.48)
        img[body & (np.sin(d1 * 80) > 0.25)] = (0.22, 0.40, 0.70)
        # foam crest with claws on the outer rim
        ang = np.arctan2(Y - c1y, X - c1x)
        claw = 0.03 * (np.sin(ang * 36) > 0)
        rim = body & (d1 > r1 - 0.04 - claw) & (ang > -2.5) & (ang < 0.15)
        img[rim] = (0.97, 0.97, 0.93)
        # spray drops inside the curl
        for k in range(12):
            px = c2x - 0.05 + 0.18 * rng.random(); py = c2y - r2 + 0.15 * rng.random()
            img[np.hypot(X - px, Y - py) < 0.011] = (0.97, 0.97, 0.93)
    elif name == 'xmastree':
        # クリスマスツリー（夜・雪原・星）
        ar = h / w
        top = np.array([0.03, 0.05, 0.18]); bot = np.array([0.12, 0.18, 0.42])
        img[:] = top + (bot - top) * np.clip(v / 0.8, 0, 1)[..., None]
        n = max(4, int(w * h * 0.02))
        sx, sy = rng.integers(0, w, n), rng.integers(0, int(h * 0.8), n)
        for x, y in zip(sx, sy):
            img[y, x] = (0.8, 0.86, 0.98)
        gnd = v > 0.84 - 0.02 * np.sin(u * 6)
        img[gnd] = (0.85, 0.9, 0.98)
        img[gnd & (v > 0.93)] = (0.68, 0.76, 0.92)
        # trunk
        img[(np.abs(u - 0.5) < 0.06) & (v > 0.76) & (v < 0.88)] = (0.45, 0.27, 0.12)
        # three tiers of green triangles
        tree = np.zeros_like(u, bool)
        for (ty, by, hw) in ((0.18, 0.42, 0.24), (0.32, 0.60, 0.34), (0.48, 0.78, 0.44)):
            m = (v > ty) & (v < by) & (np.abs(u - 0.5) < hw * (v - ty) / (by - ty))
            tree |= m
        img[tree] = (0.10, 0.50, 0.22)
        img[tree & (u > 0.5 + 0.02 * np.sin(v * 40))] = (0.07, 0.40, 0.18)
        # garland (yellow diagonal bands)
        gar = tree & (np.abs(((v - (u - 0.5) * 0.5) * 9) % 1 - 0.5) < 0.06)
        img[gar] = (1.0, 0.82, 0.25)
        # ornaments
        orn = [(0.42, 0.36, (0.95, 0.15, 0.2)), (0.56, 0.31, (0.2, 0.5, 1.0)), (0.36, 0.53, (1.0, 0.8, 0.15)),
               (0.62, 0.50, (0.95, 0.15, 0.2)), (0.48, 0.47, (0.9, 0.4, 0.85)), (0.30, 0.71, (0.2, 0.5, 1.0)),
               (0.50, 0.66, (0.95, 0.15, 0.2)), (0.70, 0.70, (1.0, 0.8, 0.15)), (0.40, 0.62, (0.9, 0.4, 0.85)), (0.60, 0.61, (0.2, 0.5, 1.0))]
        for cx, cy, c in orn:
            img[np.hypot(u - cx, (v - cy) * ar) < 0.032] = c
        # star on top
        ang = np.arctan2(v * ar - 0.16 * ar, u - 0.5); rr = np.hypot(u - 0.5, (v - 0.16) * ar)
        img[rr < 0.05 + 0.035 * np.cos(ang * 5 + np.pi / 2)] = (1.0, 0.9, 0.2)
        # presents
        for cx, c in ((0.27, (0.95, 0.2, 0.25)), (0.73, (0.25, 0.55, 1.0))):
            box = (np.abs(u - cx) < 0.08) & (v > 0.80) & (v < 0.89)
            img[box] = c
            img[box & ((np.abs(u - cx) < 0.012) | (np.abs(v - 0.845) < 0.008))] = (1.0, 0.88, 0.3)
    elif name == 'momiji':
        # 紅葉と鳥居（秋の夕方・山・赤い鳥居・舞う葉）
        ar = h / w
        top = np.array([0.45, 0.62, 0.92]); bot = np.array([1.0, 0.82, 0.55])
        img[:] = top + (bot - top) * np.clip(v / 0.6, 0, 1)[..., None]
        # far mountains (orange/red trees)
        m1 = v > 0.48 - 0.07 * np.sin(u * 5 + 0.3) - 0.03 * np.sin(u * 13)
        img[m1] = (0.85, 0.42, 0.18)
        m2 = v > 0.58 - 0.05 * np.sin(u * 7 + 2) - 0.02 * np.sin(u * 19)
        img[m2] = (0.55, 0.10, 0.12)
        # tree clumps texture (irregular)
        nz = np.sin(u * 37 + np.sin(v * 23) * 2) + np.sin(v * 41 + np.sin(u * 29) * 2) + 0.6 * np.sin((u + v) * 71)
        img[m2 & (nz > 0.6)] = (0.95, 0.55, 0.12)
        img[m2 & (nz < -0.9)] = (0.35, 0.40, 0.15)
        # stone path / ground
        gnd = v > 0.82
        img[gnd] = (0.55, 0.45, 0.35)
        path = gnd & (np.abs(u - 0.5) < 0.07 + 0.5 * (v - 0.82))
        img[path] = (0.78, 0.72, 0.62)
        # torii
        red = (0.88, 0.12, 0.1)
        img[(np.abs(u - 0.30) < 0.035) & (v > 0.36) & (v < 0.84)] = red
        img[(np.abs(u - 0.70) < 0.035) & (v > 0.36) & (v < 0.84)] = red
        kas = (v > 0.30 - 0.03 * ((u - 0.5) / 0.38) ** 2) & (v < 0.35 - 0.02 * ((u - 0.5) / 0.38) ** 2) & (np.abs(u - 0.5) < 0.38)
        img[kas] = (0.12, 0.08, 0.08)
        img[(v > 0.35) & (v < 0.38) & (np.abs(u - 0.5) < 0.33)] = red
        img[(v > 0.44) & (v < 0.47) & (np.abs(u - 0.5) < 0.27)] = red
        img[(np.abs(u - 0.5) < 0.03) & (v > 0.38) & (v < 0.44)] = red
        # big maple leaves in the corners + falling leaves
        def leaf(cx, cy, r, c):
            ang = np.arctan2((v - cy) * ar, u - cx); rr = np.hypot(u - cx, (v - cy) * ar)
            lobes = r * (0.35 + 0.65 * np.abs(np.cos(ang * 2.5 + np.pi / 4)) ** 2.2)
            img[(rr < lobes) & ~((ang > 1.2) & (ang < 1.95) & (rr > r * 0.3))] = c
        leaf(0.12, 0.10, 0.16, (0.95, 0.25, 0.1))
        leaf(0.90, 0.16, 0.13, (1.0, 0.65, 0.1))
        for cx, cy, r, c in ((0.20, 0.62, 0.05, (1.0, 0.75, 0.15)), (0.83, 0.70, 0.05, (0.95, 0.25, 0.1)),
                             (0.55, 0.20, 0.045, (0.95, 0.3, 0.1)), (0.42, 0.90, 0.05, (1.0, 0.6, 0.1)), (0.75, 0.92, 0.045, (0.9, 0.2, 0.1))):
            leaf(cx, cy, r, c)
    elif name == 'heart':
        # シンプルな形：虹色のしま模様（層）で積み上がった大きなハート。背景は落ち着いた紺〜紫
        ar = h / w
        top = np.array([0.10, 0.10, 0.25]); bot = np.array([0.22, 0.12, 0.32])
        img[:] = top + (bot - top) * v[..., None]
        x = (u - 0.5) * 2.35; y = -(v - 0.53) * 2.35 * ar
        f = (x * x + y * y - 1) ** 3 - x * x * y ** 3
        ins = f < 0
        # 層は水平のしま（砂が下から積もる層に見えるように、少し波打たせる）
        band = ((v + 0.008 * np.sin(u * 18)) * 20).astype(int)
        cols = [_hsv(0.97 - 0.07 * k, 0.75, 0.98) for k in range(9)]
        for k in range(9):
            img[ins & (band % 9 == k)] = cols[k]
        # 白い縁取り
        f2 = (x * x / 1.06 + y * y / 1.06 - 1) ** 3 - x * x / 1.06 * (y / 1.03) ** 3
        img[(f2 < 0) & ~ins] = (1.0, 0.95, 0.92)
        # 下の地面：砂の層（0秒から色が見えるように）
        gb = ((v + 0.01 * np.sin(u * 11 + 1)) * 40).astype(int)
        for k in range(6):
            img[(v > 0.84 + 0.01 * np.sin(u * 11 + 1)) & (gb % 6 == k)] = _hsv(0.55 + 0.08 * k, 0.6, 0.85)
        # 小さな星
        for _ in range(40):
            cx, cy = rng.random(), rng.random()
            img[(np.abs(u - cx) < 0.004) & (np.abs(v - cy) < 0.004 / ar) & ~(f2 < 0)] = (1, 1, 0.85)
    elif name == 'balloons':
        # カラフルな街並み（下・0秒から色が見える）の上に、しま模様の気球が浮かぶ空
        ar = h / w
        top = np.array([0.35, 0.62, 0.95]); mid = np.array([0.75, 0.85, 1.0]); bot = np.array([1.0, 0.78, 0.6])
        t = v[..., None]
        img[:] = np.where(t < 0.45, top + (mid - top) * (t / 0.45), mid + (bot - mid) * np.clip((t - 0.45) / 0.3, 0, 1))
        # 雲
        for cx, cy, s in ((0.2, 0.3, 1.0), (0.78, 0.5, 0.8), (0.55, 0.12, 0.7)):
            for dx, dy, r in ((-0.06, 0.01, 0.05), (0, -0.01, 0.065), (0.06, 0.01, 0.05)):
                img[np.hypot(u - cx - dx * s, (v - cy - dy * s) * ar) < r * s] = (1.0, 1.0, 1.0)
        # 家並み：色とりどりの家＋三角屋根＋窓
        cols = [_hsv(hh, 0.7, 0.95) for hh in (0.0, 0.08, 0.15, 0.33, 0.55, 0.62, 0.78, 0.9)]
        xs = np.cumsum(rng.uniform(0.09, 0.15, 14)); xs = np.concatenate([[-0.02], xs])
        for i in range(len(xs) - 1):
            x0, x1 = xs[i], xs[i + 1]
            if x0 > 1: break
            hy = 0.74 + rng.uniform(-0.04, 0.03)
            col = cols[i % len(cols)]
            body = (u >= x0) & (u < x1) & (v > hy)
            img[body] = col
            cxh = (x0 + x1) / 2; half = (x1 - x0) / 2
            roof = (v <= hy) & (v > hy - half / ar * 0.9 * (1 - np.abs(u - cxh) / half)) & (np.abs(u - cxh) < half)
            img[roof] = _hsv(0.02 + 0.5 * (i % 2), 0.75, 0.55)
            for wy in (hy + 0.03, hy + 0.08):
                for wx in (x0 + (x1 - x0) * 0.3, x0 + (x1 - x0) * 0.7):
                    img[(np.abs(u - wx) < 0.012) & (np.abs(v - wy) < 0.012 / ar * 1.3)] = (1.0, 0.95, 0.6)
        img[v > 0.955] = (0.85, 0.55, 0.4)
        img[(v > 0.955) & ((xx.astype(int) + (yy.astype(int) // 2) * 2) % 6 == 0)] = (0.7, 0.4, 0.3)
        # 気球（しま模様）
        for cx, cy, r, h0 in ((0.3, 0.42, 0.17, 0.0), (0.72, 0.25, 0.13, 0.55), (0.82, 0.58, 0.08, 0.15), (0.12, 0.13, 0.07, 0.75)):
            dx = (u - cx) / r; dy = (v - cy) * ar / r
            env = (dx ** 2 + dy ** 2 < 1) | ((dy >= 0) & (dy < 1.45) & (np.abs(dx) < np.sqrt(np.clip(1 - (dy / 1.45) ** 2, 0, 1)) * (1 - dy / 1.45 * 0.65)))
            stripe = ((dx + 1.2) * 3.0).astype(int)
            for k in range(7):
                img[env & (stripe % 3 == k % 3)] = _hsv(h0 + 0.13 * (k % 3), 0.8, 0.98)
            bas = (np.abs(u - cx) < 0.22 * r) & (dy > 1.65) & (dy < 1.95)
            img[bas] = (0.5, 0.3, 0.15)
            for sx in (-0.2, 0.2):
                img[(np.abs(u - cx - sx * r * (1 + 0 * dy)) < 0.004) & (dy > 1.4) & (dy <= 1.65)] = (0.3, 0.2, 0.15)
    elif name == 'sandcastle':
        # 砂→砂の城（素材そのものが形になる）。城は虹色の砂の層でできていて、0秒から色が見える
        ar = h / w
        top = np.array([0.20, 0.22, 0.48]); mid = np.array([0.95, 0.60, 0.55])
        img[:] = top + (mid - top) * np.clip(v / 0.6, 0, 1)[..., None]
        img[(v > 0.60) & (v <= 0.70)] = (0.15, 0.45, 0.75)
        img[(v > 0.60) & (v <= 0.70) & (((xx.astype(int) + yy.astype(int) * 3) % 9) == 0)] = (0.7, 0.9, 1.0)
        img[v > 0.70] = (0.93, 0.80, 0.55)
        img[(v > 0.70) & ((xx.astype(int) * 7 + yy.astype(int) * 13) % 11 == 0)] = (0.82, 0.66, 0.42)
        cas = np.zeros((h, w), bool)
        def box(x0, x1, y0, y1):
            return (u >= x0) & (u < x1) & (v >= y0) & (v < y1)
        def crenel(x0, x1, y, n):
            m = np.zeros((h, w), bool); wd = (x1 - x0) / (2 * n - 1)
            for k in range(n):
                m |= box(x0 + 2 * k * wd, x0 + (2 * k + 1) * wd, y - 0.025, y)
            return m
        cas |= box(0.14, 0.86, 0.66, 0.90) | crenel(0.14, 0.86, 0.66, 7)
        cas |= box(0.34, 0.66, 0.40, 0.66) | crenel(0.34, 0.66, 0.40, 4)
        for cx in (0.16, 0.84):
            cas |= box(cx - 0.08, cx + 0.08, 0.52, 0.90)
            cone = (v < 0.52) & (v > 0.52 - 0.11 * (1 - np.abs(u - cx) / 0.09)) & (np.abs(u - cx) < 0.09)
            cas |= cone
        cone = (v < 0.40) & (v > 0.40 - 0.15 * (1 - np.abs(u - 0.5) / 0.12)) & (np.abs(u - 0.5) < 0.12)
        cas |= cone
        band = ((v + 0.006 * np.sin(u * 20)) * 34).astype(int)
        cols = [_hsv(hh, 0.55, 0.97) for hh in (0.98, 0.07, 0.13, 0.33, 0.52, 0.62, 0.78)]
        for k in range(7):
            img[cas & (band % 7 == k)] = cols[k]
        MASKS['sandcastle'] = cas.copy()
        door = (np.abs(u - 0.5) < 0.06) & (v > 0.78) & (v < 0.90) | (np.hypot((u - 0.5), (v - 0.78) * ar * 0.9) < 0.06) & (v <= 0.78)
        img[door & cas] = (0.30, 0.18, 0.15)
        for wx, wy in ((0.42, 0.50), (0.58, 0.50), (0.16, 0.66), (0.84, 0.66), (0.28, 0.76), (0.72, 0.76)):
            img[(np.abs(u - wx) < 0.018) & (np.abs(v - wy) < 0.02) & cas] = (0.30, 0.18, 0.15)
        for cx, ty in ((0.16, 0.41), (0.84, 0.41), (0.5, 0.25)):
            img[(np.abs(u - cx) < 0.006) & (v > ty - 0.07) & (v < ty)] = (0.35, 0.25, 0.2)
            img[(u > cx) & (u < cx + 0.08 - (np.abs(v - (ty - 0.055)) * 3)) & (np.abs(v - (ty - 0.055)) < 0.02)] = (0.95, 0.15, 0.2)
    elif name == 'pyramid':
        # 砂→砂のピラミッド（素材そのものが形になる）。夕方の砂漠に、虹色の砂の層でできたピラミッド
        ar = h / w
        top = np.array([0.30, 0.20, 0.50]); mid = np.array([1.0, 0.62, 0.35])
        img[:] = top + (mid - top) * np.clip(v / 0.62, 0, 1)[..., None]
        img[np.hypot(u - 0.80, (v - 0.22) * ar) < 0.09] = (1.0, 0.90, 0.55)
        dune = 0.80 + 0.04 * np.sin(u * 7 + 1.0) + 0.02 * np.sin(u * 17)
        img[v > dune] = (0.93, 0.74, 0.45)
        img[(v > dune) & ((xx.astype(int) * 7 + yy.astype(int) * 13) % 11 == 0)] = (0.80, 0.60, 0.35)
        pyr = np.zeros((h, w), bool)
        for cx, base, ht, hw_ in ((0.47, 0.86, 0.52, 0.40), (0.84, 0.84, 0.22, 0.17)):
            pyr |= (v < base) & (v > base - ht * (1 - np.abs(u - cx) / hw_)) & (np.abs(u - cx) < hw_)
        band = ((v + 0.004 * np.sin(u * 25)) * 30).astype(int)
        cols = [_hsv(hh, 0.55, 0.97) for hh in (0.98, 0.07, 0.13, 0.33, 0.52, 0.62, 0.78)]
        for k in range(7):
            img[pyr & (band % 7 == k)] = cols[k]
        # 右の面は少し暗く（立体感）
        for cx, hw_ in ((0.47, 0.40), (0.84, 0.17)):
            img[pyr & (u > cx) & (np.abs(u - cx) < hw_)] *= 0.78
        # 石積みの横線
        img[pyr & (((v * 1000).astype(int) % 26) < 2)] *= 0.7
        MASKS['pyramid'] = pyr.copy()
    return np.clip(img, 0, 1)
