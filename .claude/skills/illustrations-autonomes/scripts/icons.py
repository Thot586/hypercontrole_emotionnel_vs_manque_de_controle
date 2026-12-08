"""Small title icons in the felt-tip style (viewBox 120 x 120)."""
import math
import numpy as np
from doodle import Doodle, person, _catmull

W = 120
T = 6.2


def new(seed):
    return Doodle(W, W, seed=seed, width=T, offset=(4.5, 3.5))


def qmark(d, cx, cy, s=1.0, w=None):
    w = T if w is None else w
    pts = [(cx - 9 * s, cy - 8 * s), (cx - 7 * s, cy - 17 * s), (cx + 2 * s, cy - 20 * s), (cx + 10 * s, cy - 15 * s),
           (cx + 9 * s, cy - 6 * s), (cx + 1 * s, cy - 1 * s), (cx, cy + 7 * s)]
    d.path(pts, w=w)
    d.circle(cx + 0.5 * s, cy + 16 * s, 1.6 * s, w=w * 1.1, overlap_deg=60)


def excl(d, cx, cy, s=1.0, w=None):
    w = T if w is None else w
    d.line((cx, cy - 18 * s), (cx + 0.5 * s, cy + 5 * s), w=w)
    d.circle(cx + 0.5 * s, cy + 15 * s, 1.6 * s, w=w * 1.1, overlap_deg=60)


def check(d, x, y, s=1.0, w=None):
    d.path([(x - 7 * s, y), (x - 2 * s, y + 6 * s), (x + 9 * s, y - 8 * s)], w=w, smooth=False)


def cross(d, x, y, s=1.0, w=None):
    d.line((x - 7 * s, y - 7 * s), (x + 7 * s, y + 7 * s), w=w)
    d.line((x + 7 * s, y - 7 * s), (x - 7 * s, y + 7 * s), w=w)


def arrowhead(d, tip, direction, size=11, w=None):
    tx, ty = tip
    dx, dy = direction
    n = math.hypot(dx, dy)
    dx, dy = dx / n, dy / n
    px, py = -dy, dx
    a = (tx - dx * size + px * size * 0.7, ty - dy * size + py * size * 0.7)
    b = (tx - dx * size - px * size * 0.7, ty - dy * size - py * size * 0.7)
    d.path([a, tip, b], w=w, smooth=False)


def cloud_pts(cx, cy, rx, ry, bumps=7, depth=0.16):
    pts = []
    for k in range(bumps * 12):
        a = 2 * math.pi * k / (bumps * 12)
        r = 1 + depth * abs(math.sin(bumps * a / 2))
        pts.append((cx + rx * r * math.cos(a), cy + ry * r * math.sin(a)))
    return pts


def ico_question(fill="gris", seed=1):
    d = new(seed)
    pts = cloud_pts(58, 50, 36, 30)
    d.fill(pts, fill)
    d.path(pts, closed=True, smooth=False)
    d.circle(28, 93, 6, fill=fill)
    d.circle(17, 108, 3.5)
    qmark(d, 58, 47, 1.05)
    return d


def ico_clipboard(fill="gris", seed=2):
    d = new(seed)
    d.rrect(24, 18, 72, 92, r=9, fill=fill)
    d.rrect(44, 10, 32, 15, r=5, fill="#FFFFFF")
    for i, yy in enumerate((48, 70, 92)):
        check(d, 40, yy, 0.8, w=T * 0.9)
        d.line((54, yy - 1), (82, yy - 2), w=T * 0.85)
    return d


def ico_two(fill="gris", seed=3):
    d = new(seed)
    for cx, f, sd in ((40, fill, 0), (82, fill, 1)):
        d.circle(cx, 46, 15, fill=f)
        body = [(cx - 21, 104), (cx - 22, 82), (cx - 14, 66), (cx, 63), (cx + 14, 66), (cx + 22, 82), (cx + 21, 104)]
        d.fill(_catmull(body, closed=True), f)
        d.path(body)
        d.line((cx - 21, 104), (cx + 21, 104), bow=0.02)
    return d


def ico_slider(fill="ciel", seed=4):
    d = new(seed)
    d.line((12, 62), (108, 62), w=T)
    d.line((12, 50), (12, 74), w=T * 0.9)
    d.line((108, 50), (108, 74), w=T * 0.9)
    d.circle(60, 62, 15, fill=fill)
    return d


def ico_loupe(fill="ciel", seed=5):
    d = new(seed)
    d.circle(50, 50, 30, fill=fill)
    d.arc(50, 50, 19, 200, 260, w=T * 0.8)
    d.line((72, 72), (104, 104), w=T * 1.6)
    return d


def ico_venn(fill="ciel", seed=6):
    d = new(seed)
    d.circle(44, 60, 30, fill=fill)
    d.circle(76, 60, 30)
    return d


def ico_scale(fill="ciel", seed=7):
    d = new(seed)
    d.line((60, 22), (60, 100))
    d.line((40, 102), (80, 102))
    d.line((18, 34), (102, 30))
    d.circle(60, 20, 5)
    for cx, cy, f in ((24, 70, fill), (96, 66, fill)):
        d.line((cx - 4, cy - 34 if cx < 60 else cy - 34), (cx - 14, cy), w=T * 0.7)
        d.line((cx + 4, cy - 34), (cx + 14, cy), w=T * 0.7)
        pts = [(cx - 17, cy), (cx - 10, cy + 11), (cx + 10, cy + 11), (cx + 17, cy)]
        d.fill(pts + [(cx, cy + 2)], f, smooth=True)
        d.path(pts + [(cx - 17, cy)], smooth=False)
    return d


def ico_converge(fill="gris", seed=8):
    d = new(seed)
    d.circle(60, 60, 16, fill=fill)
    d.line((8, 60), (36, 60))
    arrowhead(d, (40, 60), (1, 0), 12)
    d.line((112, 60), (84, 60))
    arrowhead(d, (80, 60), (-1, 0), 12)
    return d


def ico_warning(fill="peche", seed=9):
    d = new(seed)
    pts = [(60, 14), (106, 98), (14, 98)]
    d.fill(pts, fill)
    d.path([(60, 14), (106, 98), (14, 98), (60, 14), (64, 22)], smooth=False)
    excl(d, 60, 64, 1.0)
    return d


def ico_checkcross(fill="sauge", seed=10):
    d = new(seed)
    d.circle(36, 60, 24, fill="sauge")
    check(d, 36, 62, 1.25)
    d.circle(86, 60, 24, fill="sauge")
    cross(d, 86, 60, 1.0)
    return d


def ico_target(fill="sauge", seed=11):
    d = new(seed)
    d.circle(56, 64, 42, fill=fill)
    d.circle(56, 64, 27)
    d.circle(56, 64, 11)
    d.line((58, 62), (104, 16), w=T)
    d.path([(92, 12), (106, 14), (108, 28)], smooth=False)
    return d


def ico_smile(fill="sauge", seed=12):
    d = new(seed)
    d.circle(60, 60, 44, fill=fill)
    d.line((44, 46), (44, 60), w=T * 0.95)
    d.line((76, 46), (76, 60), w=T * 0.95)
    d.arc(44, 38, 9, 200, 340, w=T * 0.8)
    d.arc(76, 38, 9, 200, 340, w=T * 0.8)
    d.arc(60, 66, 20, 25, 155, w=T)
    return d


def ico_bubbles(fill="sauge", seed=13):
    d = new(seed)
    b1 = d.rrect_pts(10, 16, 66, 46, 14)
    d.fill(b1, fill)
    d.path(b1, closed=True, smooth=False)
    d.path([(24, 60), (18, 76), (38, 61)], smooth=False)
    b2 = d.rrect_pts(46, 52, 64, 44, 14)
    d.fill(b2, "#FFFFFF", offset=(0, 0), scale=1.0)
    d.fill(b2, fill)
    d.path(b2, closed=True, smooth=False)
    d.path([(94, 94), (102, 110), (82, 95)], smooth=False)
    for yy in (68, 80):
        d.line((60, yy), (96, yy), w=T * 0.8)
    return d


def ico_brokenlink(fill="sauge", seed=14):
    d = new(seed)
    for (cx, cy, rot) in ((38, 70, -0.7), (82, 50, -0.7)):
        pts = d.ellipse_pts(cx, cy, 24, 13, rot, 0, 2 * math.pi, n=60, irregular=0.0)
        d.fill(pts, fill)
        d.path(list(map(tuple, pts)), closed=True, smooth=False)
    d.line((52, 26), (56, 36), w=T * 0.8)
    d.line((64, 22), (64, 33), w=T * 0.8)
    d.line((62, 90), (58, 100), w=T * 0.8)
    d.line((70, 88), (74, 98), w=T * 0.8)
    return d


def ico_notebook(fill="sauge", seed=15):
    d = new(seed)
    d.rrect(26, 14, 70, 94, r=7, fill=fill)
    for yy in (26, 44, 62, 80, 98):
        d.circle(26, yy, 4.5, w=T * 0.7)
    qmark(d, 64, 58, 1.0)
    return d


def ico_dice(fill="sauge", seed=16):
    d = new(seed)
    front = [(18, 46), (74, 46), (74, 102), (18, 102)]
    top = [(18, 46), (44, 22), (100, 22), (74, 46)]
    side = [(74, 46), (100, 22), (100, 78), (74, 102)]
    d.fill(front + [(18, 46)], fill)
    d.fill(side, fill)
    d.path(front + [(18, 46)], smooth=False)
    d.path([(18, 46), (44, 22), (100, 22), (100, 78), (74, 102)], smooth=False)
    d.line((74, 46), (100, 22))
    for (x, y) in ((32, 60), (46, 74), (60, 88)):
        d.circle(x, y, 3.2, w=T * 0.9, overlap_deg=40)
    d.circle(59, 34, 3, w=T * 0.8, overlap_deg=40)
    return d


def ico_flask(fill="sauge", seed=17):
    d = new(seed)
    pts = [(48, 14), (48, 46), (20, 98), (24, 106), (96, 106), (100, 98), (72, 46), (72, 14)]
    liquid = [(34, 72), (86, 72), (100, 98), (96, 106), (24, 106), (20, 98)]
    d.fill(liquid, fill)
    d.path(pts, smooth=False)
    d.line((40, 14), (80, 14))
    d.circle(52, 86, 4, w=T * 0.75)
    d.circle(68, 92, 3, w=T * 0.75)
    d.circle(62, 60, 3.5, w=T * 0.75)
    return d


def ico_toolbox(fill="sauge", seed=18):
    d = new(seed)
    d.rrect(12, 46, 96, 58, r=6, fill=fill)
    d.line((12, 66), (108, 66))
    d.path([(42, 46), (44, 26), (76, 26), (78, 46)], smooth=False)
    d.rrect(52, 60, 16, 14, r=3, fill="#FFFFFF")
    return d


def ico_shield(fill="sauge", seed=19):
    d = new(seed)
    pts = [(60, 10), (100, 24), (98, 62), (82, 92), (60, 110), (38, 92), (22, 62), (20, 24)]
    d.fill(_catmull(pts, closed=True), fill)
    d.path(pts, closed=True)
    check(d, 58, 60, 1.6)
    return d


def ico_team(fill="sauge", seed=20):
    d = new(seed)
    for cx, cy, r, f in ((28, 50, 12, fill), (92, 50, 12, fill), (60, 44, 15, fill)):
        d.circle(cx, cy, r, fill=f)
        body = [(cx - r * 1.4, cy + r * 4.0), (cx - r * 1.45, cy + r * 2.4), (cx - r * 0.9, cy + r * 1.25), (cx, cy + r * 1.05),
                (cx + r * 0.9, cy + r * 1.25), (cx + r * 1.45, cy + r * 2.4), (cx + r * 1.4, cy + r * 4.0)]
        d.fill(_catmull(body, closed=True), f)
        d.path(body)
    return d


def heart_pts(cx, cy, s):
    pts = []
    for k in range(80):
        t = 2 * math.pi * k / 80
        x = 16 * math.sin(t) ** 3
        y = -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
        pts.append((cx + x * s, cy + y * s))
    return pts


def ico_heart(fill="peche", seed=21):
    d = new(seed)
    pts = heart_pts(60, 60, 2.9)
    d.fill(pts, fill)
    d.path(pts, closed=True, smooth=False)
    return d


def ico_chart(fill="sauge", seed=22):
    d = new(seed)
    d.line((18, 14), (18, 104))
    d.line((18, 104), (108, 104))
    d.line((40, 60), (100, 60), w=T * 0.6)
    for (x, lo, hi, f) in ((40, 30, 80, fill), (70, 48, 96, fill), (98, 50, 94, fill)):
        d.line((x, lo), (x, hi), w=T * 0.9)
        d.circle(x, (lo + hi) / 2 - 4, 7, fill=f)
    return d


def ico_layers(fill="menthe", seed=23):
    d = new(seed)
    for i, (y, f) in enumerate(((70, fill), (50, fill), (30, fill))):
        pts = [(60, y - 18), (106, y), (60, y + 18), (14, y)]
        d.fill(pts, f)
        d.path(pts + [(60, y - 18)], smooth=False)
    return d


def ico_compass(fill="menthe", seed=24):
    d = new(seed)
    d.circle(60, 60, 44, fill=fill)
    needle = [(60, 24), (70, 60), (60, 96), (50, 60)]
    d.fill([(60, 24), (70, 60), (50, 60)], "#FFFFFF", offset=(0, 0), scale=1.0)
    d.path(needle + [(60, 24)], smooth=False)
    d.circle(60, 60, 4)
    return d


def ico_cycle(fill="menthe", seed=25):
    d = new(seed)
    d.circle(60, 60, 30, fill=fill, overlap_deg=0)
    d.inks.pop()
    d.arc(60, 60, 36, 200, 340)
    arrowhead(d, (93, 70), (0.25, 1), 12)
    d.arc(60, 60, 36, 20, 160)
    arrowhead(d, (27, 50), (-0.25, -1), 12)
    return d


def ico_speech(fill="menthe", seed=26):
    d = new(seed)
    b = d.rrect_pts(12, 18, 96, 62, 18)
    d.fill(b, fill)
    d.path(b, closed=True, smooth=False)
    d.path([(34, 78), (28, 104), (54, 80)], smooth=False)
    excl(d, 60, 47, 0.9)
    return d


def ico_sprout(fill="menthe", seed=27):
    d = new(seed)
    soil = [(16, 92), (34, 82), (60, 80), (86, 82), (104, 92)]
    pass
    d.path(soil)
    d.path([(60, 84), (58, 62), (60, 40)])
    leaf1 = [(58, 60), (36, 54), (24, 38), (44, 38), (58, 52)]
    leaf2 = [(61, 46), (76, 28), (100, 24), (94, 44), (62, 50)]
    for lf in (leaf1, leaf2):
        d.fill(lf, fill, smooth=True)
        d.path(lf, closed=True)
    return d


def ico_calendar(fill="menthe", seed=28):
    d = new(seed)
    d.rrect(14, 22, 92, 84, r=8, fill="#FFFFFF")
    d.fill([(16, 24), (104, 24), (104, 44), (16, 44)], fill)
    d.line((14, 44), (106, 44))
    d.line((38, 12), (38, 30))
    d.line((82, 12), (82, 30))
    for (x, y) in ((34, 62), (60, 62), (86, 62), (34, 86), (60, 86)):
        d.circle(x, y, 3, w=T * 0.8, overlap_deg=40)
    check(d, 86, 86, 0.9, w=T * 0.9)
    return d


def ico_chairs(fill="menthe", seed=29):
    d = new(seed)
    for f, x0 in ((1, 14), (-1, 106)):
        seat = [(x0, 64), (x0 + f * 34, 64), (x0 + f * 34, 72), (x0, 72)]
        d.fill(seat + [(x0, 64)], fill)
        d.line((x0, 64), (x0 + f * 36, 64))
        d.line((x0 + f * 2, 64), (x0, 18))
        d.line((x0 + f * 4, 66), (x0 + f * 4, 104))
        d.line((x0 + f * 32, 66), (x0 + f * 32, 104))
    return d


def ico_lifebuoy(fill="menthe", seed=30):
    d = new(seed)
    d.circle(60, 60, 44, fill=fill)
    d.circle(60, 60, 20, fill="#FFFFFF")
    for a in (45, 135, 225, 315):
        r1, r2 = 21, 43
        ar = math.radians(a)
        d.line((60 + r1 * math.cos(ar - 0.2), 60 + r1 * math.sin(ar - 0.2)), (60 + r2 * math.cos(ar - 0.13), 60 + r2 * math.sin(ar - 0.13)), w=T * 0.8)
        d.line((60 + r1 * math.cos(ar + 0.2), 60 + r1 * math.sin(ar + 0.2)), (60 + r2 * math.cos(ar + 0.13), 60 + r2 * math.sin(ar + 0.13)), w=T * 0.8)
    return d


def ico_pill(fill="menthe", seed=31):
    d = new(seed)
    rot = -0.75
    pts = d.ellipse_pts(60, 60, 48, 19, rot, 0, 2 * math.pi, n=80, irregular=0.0)
    half = [tuple(p) for p in pts[:40]]
    d.fill(pts, "#FFFFFF", offset=(0, 0), scale=1.0)
    d.fill(half + [(60, 60)], fill)
    d.path([tuple(p) for p in pts], closed=True, smooth=False)
    d.line((60 - 14 * math.sin(-rot) * 1.0, 60 - 14 * math.cos(rot)), (60 + 14 * math.sin(-rot), 60 + 14 * math.cos(rot)))
    return d


def ico_house(fill="menthe", seed=32):
    d = new(seed)
    walls = [(24, 56), (24, 104), (96, 104), (96, 56)]
    roof = [(12, 60), (60, 16), (108, 60)]
    d.fill(walls, fill)
    d.path(walls, smooth=False)
    d.path(roof, smooth=False)
    hp = heart_pts(60, 78, 1.1)
    d.fill(hp, "#FFFFFF", offset=(0, 0), scale=1.0)
    d.path(hp, closed=True, smooth=False)
    return d


def ico_stairs(fill="menthe", seed=33):
    d = new(seed)
    pts = [(10, 104), (10, 80), (42, 80), (42, 56), (74, 56), (74, 32), (108, 32), (108, 104)]
    d.fill(pts, fill)
    d.path(pts + [(10, 104)], smooth=False)
    d.path([(22, 66), (46, 40), (70, 18)], w=T * 0.8)
    arrowhead(d, (72, 16), (1, -0.9), 11, w=T * 0.8)
    return d


def ico_puzzle(fill="menthe", seed=34):
    d = new(seed)
    pts = [(22, 34), (46, 34), (44, 26), (50, 18), (62, 18), (68, 26), (66, 34), (90, 34), (90, 56), (98, 54), (106, 60),
           (106, 72), (98, 78), (90, 76), (90, 100), (22, 100), (22, 76), (30, 74), (34, 66), (30, 58), (22, 56)]
    d.fill(pts, fill, smooth=True)
    d.path(pts, closed=True, smooth=True)
    return d


def ico_key(fill="gris", seed=35):
    d = new(seed)
    d.circle(36, 44, 22, fill=fill)
    d.circle(36, 44, 7)
    d.line((52, 60), (102, 104))
    d.line((78, 82), (70, 92))
    d.line((90, 94), (82, 104))
    return d


def ico_book(fill="gris", seed=36):
    d = new(seed)
    left = [(60, 32), (40, 22), (14, 24), (14, 96), (40, 94), (60, 104)]
    right = [(60, 32), (80, 22), (106, 24), (106, 96), (80, 94), (60, 104)]
    d.fill(left, fill, smooth=False)
    d.fill(right, fill, smooth=False)
    d.path(left, smooth=True)
    d.path(right, smooth=True)
    d.line((60, 32), (60, 104))
    for yy in (46, 62, 78):
        d.line((24, yy), (48, yy + 2), w=T * 0.6)
        d.line((72, yy + 2), (96, yy), w=T * 0.6)
    return d


def ico_bulb(fill="gris", seed=37):
    d = new(seed)
    pts = [(46, 80), (34, 62), (30, 44), (40, 22), (60, 14), (80, 22), (90, 44), (86, 62), (74, 80)]
    d.fill(_catmull(pts, closed=True), fill)
    d.path(pts)
    d.line((46, 80), (74, 80))
    d.line((48, 90), (72, 90))
    d.line((52, 100), (68, 100))
    d.path([(52, 72), (52, 56), (56, 50), (60, 56), (64, 50), (68, 56), (68, 72)], w=T * 0.7, smooth=True)
    return d


ICONS = {name[4:]: fn for name, fn in globals().items() if name.startswith("ico_")}
