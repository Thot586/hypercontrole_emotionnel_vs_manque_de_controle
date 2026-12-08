"""Hand-drawn pictogram engine: felt-tip ink strokes with an offset pastel fill.

Style rules (user's saved style):
- ink close to black (#141818), felt-tip look, varying width, rounded ends,
  slight tremble, lines that may overlap at junctions;
- one flat pastel fill per drawing, offset by a few units from the ink;
- round neutral characters: circle head, rounded bust without neck,
  mitten hands with thumb, face reduced to two dashes and a mouth.
"""
import math
import subprocess
import numpy as np

INK = "#141818"
PASTEL = {
    "ciel": "#B6D3F0",     # surcontrôle
    "gris": "#C8D9EB",     # neutre, structure
    "sauge": "#C1DECB",    # équipe, prise en charge
    "menthe": "#C8E6E2",   # GPM
    "peche": "#F6D2C2",    # sous-contrôle, TPB
}


def _catmull(points, closed=False, per_seg=14):
    pts = [np.array(p, float) for p in points]
    if len(pts) < 3:
        return np.array(pts)
    if closed:
        ext = [pts[-1]] + pts + [pts[0], pts[1]]
    else:
        ext = [pts[0]] + pts + [pts[-1]]
    out = []
    for i in range(1, len(ext) - 2):
        p0, p1, p2, p3 = ext[i - 1], ext[i], ext[i + 1], ext[i + 2]
        for k in range(per_seg):
            t = k / per_seg
            t2, t3 = t * t, t * t * t
            v = 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2
                       + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
            out.append(v)
    out.append(ext[-2])
    return np.array(out)


def _resample(pts, step):
    pts = np.asarray(pts, float)
    seg = np.linalg.norm(np.diff(pts, axis=0), axis=1)
    s = np.concatenate([[0], np.cumsum(seg)])
    total = s[-1]
    if total < 1e-6:
        return pts[:1].repeat(2, axis=0), np.array([0.0, 0.0])
    n = max(int(total / step), 2)
    si = np.linspace(0, total, n + 1)
    x = np.interp(si, s, pts[:, 0])
    y = np.interp(si, s, pts[:, 1])
    return np.stack([x, y], axis=1), si


def _normals(pts):
    d = np.gradient(pts, axis=0)
    ln = np.linalg.norm(d, axis=1, keepdims=True)
    ln[ln < 1e-9] = 1e-9
    t = d / ln
    return np.stack([-t[:, 1], t[:, 0]], axis=1), t


class Doodle:
    def __init__(self, w, h, seed=7, width=5.0, offset=(4.0, 3.0)):
        self.w, self.h = w, h
        self.rng = np.random.default_rng(seed)
        self.base_w = width
        self.offset = offset
        self.fills = []
        self.inks = []
        self.raw = []  # raw svg snippets drawn above fills, below ink

    # ---------- noise helpers ----------
    def _noise(self, s, waves):
        out = np.zeros_like(s)
        for lam, amp in waves:
            out += amp * np.sin(2 * math.pi * s / lam + self.rng.uniform(0, 2 * math.pi))
        return out

    # ---------- ink ----------
    def stroke(self, pts, w=None, wobble=0.55, taper=(0.72, 0.78), smooth=False, closed=False):
        w = self.base_w if w is None else w
        if smooth:
            pts = _catmull(pts, closed=closed)
        pts, s = _resample(pts, 0.7)
        if len(pts) < 2:
            return
        nrm, tan = _normals(pts)
        L = s[-1]
        jit = self._noise(s, [(46, 0.55), (19, 0.28), (8, 0.10)]) * wobble
        pts = pts + nrm * jit[:, None]
        nrm, tan = _normals(pts)
        wp = w * (1 + self._noise(s, [(61, 0.10), (23, 0.06)]))
        ramp = max(w * 1.6, 1e-3)
        a = np.clip(s / ramp, 0, 1)
        b = np.clip((L - s) / ramp, 0, 1)
        wp = wp * (taper[0] + (1 - taper[0]) * a) * (taper[1] + (1 - taper[1]) * b)
        left = pts + nrm * (wp[:, None] / 2)
        right = pts - nrm * (wp[:, None] / 2)
        poly = list(left)
        # end cap
        c, r, ang = pts[-1], wp[-1] / 2, math.atan2(nrm[-1, 1], nrm[-1, 0])
        for k in range(1, 12):
            th = ang - math.pi * k / 12
            poly.append(c + r * np.array([math.cos(th), math.sin(th)]))
        poly += list(right[::-1])
        c, r, ang = pts[0], wp[0] / 2, math.atan2(-nrm[0, 1], -nrm[0, 0])
        for k in range(1, 12):
            th = ang - math.pi * k / 12
            poly.append(c + r * np.array([math.cos(th), math.sin(th)]))
        self.inks.append(poly)

    def line(self, p1, p2, w=None, bow=0.04, wobble=0.5):
        p1, p2 = np.array(p1, float), np.array(p2, float)
        d = p2 - p1
        L = np.linalg.norm(d)
        n = np.array([-d[1], d[0]]) / max(L, 1e-9)
        ctrl = (p1 + p2) / 2 + n * L * bow * self.rng.uniform(-1, 1)
        t = np.linspace(0, 1, max(int(L / 2), 8))[:, None]
        pts = (1 - t) ** 2 * p1 + 2 * (1 - t) * t * ctrl + t ** 2 * p2
        self.stroke(pts, w=w, wobble=wobble)

    def path(self, pts, w=None, closed=False, overlap=0.06, wobble=0.55, smooth=True):
        pts = [tuple(p) for p in pts]
        if closed:
            dense = _catmull(pts, closed=True) if smooth else np.array(pts + [pts[0]], float)
            n = len(dense)
            extra = max(int(n * overlap), 2)
            start = int(self.rng.integers(0, n))
            seq = np.concatenate([dense[start:], dense[:start], dense[:extra][::1] if start == 0 else dense[start:start + extra]])
            self.stroke(seq, w=w, wobble=wobble)
        else:
            self.stroke(_catmull(pts) if smooth else np.array(pts, float), w=w, wobble=wobble)

    def ellipse_pts(self, cx, cy, rx, ry, rot=0.0, a0=0.0, sweep=2 * math.pi, n=90, irregular=0.025):
        th = a0 + np.linspace(0, sweep, n)
        rad = 1 + self._noise(th * 30, [(70, irregular), (31, irregular * 0.5)])
        x = rx * np.cos(th) * rad
        y = ry * np.sin(th) * rad
        cr, sr = math.cos(rot), math.sin(rot)
        return np.stack([cx + x * cr - y * sr, cy + x * sr + y * cr], axis=1)

    def circle(self, cx, cy, r, w=None, fill=None, overlap_deg=28, ry=None, rot=0.0):
        ry = r if ry is None else ry
        a0 = self.rng.uniform(0, 2 * math.pi)
        pts = self.ellipse_pts(cx, cy, r, ry, rot, a0, 2 * math.pi + math.radians(overlap_deg), n=120)
        if fill:
            self.fill(self.ellipse_pts(cx, cy, r * 0.98, ry * 0.98, rot, 0, 2 * math.pi, n=90), fill)
        self.stroke(pts, w=w)

    def arc(self, cx, cy, r, a0_deg, a1_deg, w=None, ry=None):
        ry = r if ry is None else ry
        a0, a1 = math.radians(a0_deg), math.radians(a1_deg)
        th = np.linspace(a0, a1, 40)
        pts = np.stack([cx + r * np.cos(th), cy + ry * np.sin(th)], axis=1)
        self.stroke(pts, w=w)

    def rrect_pts(self, x, y, w, h, r):
        r = min(r, w / 2, h / 2)
        pts = []
        for (cx, cy, a0) in ((x + w - r, y + r, -90), (x + w - r, y + h - r, 0), (x + r, y + h - r, 90), (x + r, y + r, 180)):
            for k in range(10):
                a = math.radians(a0 + 90 * k / 9)
                pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
        return pts

    def rrect(self, x, y, w, h, r=6, wd=None, fill=None):
        pts = self.rrect_pts(x, y, w, h, r)
        if fill:
            self.fill(pts, fill, smooth=False)
        self.path(pts, w=wd, closed=True, smooth=False)

    # ---------- fills ----------
    def fill(self, pts, color, smooth=False, offset=None, scale=0.985):
        pts = np.asarray(_catmull(pts, closed=True) if smooth else pts, float)
        c = pts.mean(axis=0)
        pts = c + (pts - c) * scale
        ox, oy = self.offset if offset is None else offset
        self.fills.append((pts + np.array([ox, oy]), PASTEL.get(color, color)))

    # ---------- output ----------
    def svg(self):
        def d_of(poly):
            p = np.asarray(poly)
            return "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in p) + " Z"
        parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}">']
        for poly, col in self.fills:
            parts.append(f'<path d="{d_of(poly)}" fill="{col}" stroke="none"/>')
        parts += self.raw
        for poly in self.inks:
            parts.append(f'<path d="{d_of(poly)}" fill="{INK}" fill-rule="nonzero"/>')
        parts.append("</svg>")
        return "\n".join(parts)

    def save(self, name, px_w, out_dir="img", svg_dir="svg", trim=True):
        svg_path = f"{svg_dir}/{name}.svg"
        png_path = f"{out_dir}/{name}.png"
        with open(svg_path, "w") as f:
            f.write(self.svg())
        px_h = int(round(px_w * self.h / self.w))
        subprocess.run(["rsvg-convert", "-w", str(px_w), "-h", str(px_h), svg_path, "-o", png_path], check=True)
        if trim:
            from PIL import Image
            im = Image.open(png_path).convert("RGBA")
            bb = im.getchannel("A").getbbox()
            if bb:
                pad = int(px_w * 0.02)
                l, t, r, b = bb
                im = im.crop((max(l - pad, 0), max(t - pad, 0), min(r + pad, im.size[0]), min(b + pad, im.size[1])))
                im.save(png_path)
        return png_path


# ---------------------------------------------------------------------------
# Characters
# ---------------------------------------------------------------------------

def _xf(pts, ox, oy, s, mirror=False, rot=0.0, pivot=(0, 0)):
    out = []
    cr, sr = math.cos(rot), math.sin(rot)
    for (x, y) in pts:
        if mirror:
            x = -x
        x, y = x - pivot[0], y - pivot[1]
        x, y = x * cr - y * sr, x * sr + y * cr
        x, y = x + pivot[0], y + pivot[1]
        out.append((ox + x * s, oy + y * s))
    return out


def mitten(d, hand, direction, R, T, fill=None, thumb_side=1):
    """Mitten hand at point `hand`, pointing along `direction` (unit vector)."""
    hx, hy = hand
    dx, dy = direction
    nx, ny = (-dy * thumb_side, dx * thumb_side)
    L, Wd = 0.30 * R, 0.25 * R
    def loc(u, v):
        return (hx + dx * u + nx * v, hy + dy * u + ny * v)
    pts = []
    for k in range(28):
        a = 2 * math.pi * k / 28
        pts.append(loc(L * 0.55 + L * math.cos(a), Wd * math.sin(a)))
    thumb = [loc(L * 0.05, Wd * 0.7), loc(L * 0.12, Wd * 1.45), loc(L * 0.45, Wd * 1.6), loc(L * 0.62, Wd * 0.95)]
    if fill:
        d.fill(pts, fill)
        d.fill(thumb + [loc(L * 0.3, Wd * 0.6)], fill, smooth=True)
    d.path(pts, w=T, closed=True, smooth=False)
    d.path(thumb, w=T * 0.9, smooth=True)


def limb(d, p0, p1, R, T, fill=None, hand=True, thumb_side=1, width=0.34):
    p0, p1 = np.array(p0, float), np.array(p1, float)
    v = p1 - p0
    L = np.linalg.norm(v)
    u = v / max(L, 1e-9)
    n = np.array([-u[1], u[0]])
    hw = width * R / 2
    a1, a2 = p0 + n * hw, p1 + n * hw
    b1, b2 = p0 - n * hw, p1 - n * hw
    if fill:
        d.fill([tuple(a1), tuple(a2), tuple(b2), tuple(b1)], fill)
    d.line(a1, a2, w=T, bow=0.03)
    d.line(b1, b2, w=T, bow=0.03)
    if hand:
        mitten(d, tuple(p1), tuple(u), R, T, fill=fill, thumb_side=thumb_side)


def face(d, cx, cy, R, T, mouth="smile", eyes="dash", brows=None, look=(0, 0), profile=0):
    lx, ly = look
    ex = 0.33 * R
    ey = -0.06 * R + ly * R
    if profile:
        xs = [cx + profile * 0.42 * R + lx * R]
    else:
        xs = [cx - ex + lx * R, cx + ex + lx * R]
    for x in xs:
        if eyes == "dash":
            d.line((x, cy + ey - 0.12 * R), (x, cy + ey + 0.1 * R), w=T * 0.95, bow=0.02)
        elif eyes == "closed":
            d.arc(x, cy + ey + 0.02 * R, 0.12 * R, 200, 340, w=T * 0.85)
        elif eyes == "down":
            d.line((x - 0.06 * R, cy + ey + 0.08 * R), (x + 0.06 * R, cy + ey + 0.12 * R), w=T * 0.85, bow=0.02)
        elif eyes == "wide":
            d.line((x, cy + ey - 0.16 * R), (x, cy + ey + 0.1 * R), w=T * 1.05, bow=0.02)
    if brows:
        for i, x in enumerate(xs):
            side = (-1 if i == 0 else 1) if not profile else profile
            yb = cy + ey - 0.32 * R
            if brows == "raised":
                d.arc(x, yb + 0.08 * R, 0.14 * R, 210, 330, w=T * 0.8)
            elif brows == "angry":
                # inner end low, outer end high
                d.line((x + side * 0.15 * R, yb - 0.05 * R), (x - side * 0.12 * R, yb + 0.07 * R), w=T * 0.85, bow=0.02)
            elif brows == "worried":
                # inner end high, outer end low
                d.line((x + side * 0.15 * R, yb + 0.06 * R), (x - side * 0.12 * R, yb - 0.05 * R), w=T * 0.85, bow=0.02)
    mx = cx + lx * R + (profile * 0.42 * R if profile else 0)
    my = cy + 0.40 * R + ly * R
    if mouth == "smile":
        if profile:
            d.arc(mx - profile * 0.08 * R, my - 0.12 * R, 0.16 * R, 30 if profile > 0 else 60, 150 if profile > 0 else 150, w=T * 0.9)
        else:
            d.arc(mx, my - 0.17 * R, 0.27 * R, 25, 155, w=T * 0.95)
    elif mouth == "small":
        d.arc(mx, my - 0.08 * R, 0.15 * R, 35, 145, w=T * 0.9)
    elif mouth == "flat":
        d.line((mx - 0.18 * R, my), (mx + 0.18 * R, my), w=T * 0.9, bow=0.02)
    elif mouth == "frown":
        d.arc(mx, my + 0.15 * R, 0.2 * R, 205, 335, w=T * 0.9)
    elif mouth == "open":
        d.circle(mx, my + 0.02 * R, 0.13 * R, w=T * 0.85, ry=0.1 * R)
    elif mouth == "shout":
        d.circle(mx, my + 0.04 * R, 0.17 * R, w=T * 0.9, ry=0.15 * R)


def person(d, x, y, R=30, T=None, fill="ciel", arms="down", mouth="smile", eyes="dash",
           brows=None, look=(0, 0), lean=0.0, bottom=True, body_h=2.15, mirror=False):
    """Front-view bust character. (x, y) = centre of the head."""
    T = d.base_w if T is None else T
    rot = math.radians(lean)
    piv = (0, 3.1 * R)

    def P(pts):
        return _xf(pts, x, y, 1.0, mirror=mirror, rot=rot, pivot=piv)

    top = 0.93 * R
    bot = top + body_h * R
    body = [(-1.0 * R, bot), (-1.02 * R, top + 1.1 * R), (-0.78 * R, top + 0.28 * R), (-0.35 * R, top + 0.02 * R),
            (0, top - 0.02 * R), (0.35 * R, top + 0.02 * R), (0.78 * R, top + 0.28 * R), (1.02 * R, top + 1.1 * R),
            (1.0 * R, bot)]
    body_fill = body + [(0.0, bot + 0.02 * R)]
    d.fill(P(_catmull(body_fill, closed=True)), fill)
    d.stroke(P(_catmull(body)))
    if bottom:
        d.line(P([(-1.0 * R, bot)])[0], P([(1.0 * R, bot)])[0], bow=0.02)
    # head
    hc = P([(0, 0)])[0]
    d.circle(hc[0], hc[1], R, fill=fill)
    face(d, hc[0], hc[1], R, T, mouth=mouth, eyes=eyes, brows=brows, look=look)
    # arms
    sh_l, sh_r = (-0.72 * R, top + 0.42 * R), (0.72 * R, top + 0.42 * R)
    if arms == "down":
        for sh, hd, ts in (((-0.8 * R, top + 0.42 * R), (-1.38 * R, top + 1.6 * R), -1), ((0.8 * R, top + 0.42 * R), (1.38 * R, top + 1.6 * R), 1)):
            a, b = P([sh, hd])
            limb(d, a, b, R, T, fill=fill, thumb_side=ts if not mirror else -ts)
    elif arms == "crossed":
        a, b = P([(-0.78 * R, top + 0.95 * R), (0.55 * R, top + 1.32 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=-1)
        a, b = P([(0.78 * R, top + 1.1 * R), (-0.5 * R, top + 1.05 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=1)
    elif arms == "up":
        for sh, hd, ts in ((sh_l, (-1.55 * R, -0.55 * R), 1), (sh_r, (1.55 * R, -0.55 * R), -1)):
            a, b = P([sh, hd])
            limb(d, a, b, R, T, fill=fill, thumb_side=ts)
    elif arms == "open":
        for sh, hd, ts in ((sh_l, (-1.75 * R, top + 0.95 * R), 1), (sh_r, (1.75 * R, top + 0.95 * R), -1)):
            a, b = P([sh, hd])
            limb(d, a, b, R, T, fill=fill, thumb_side=ts)
    elif arms == "one_up":
        a, b = P([sh_l, (-1.18 * R, top + 1.75 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=-1)
        a, b = P([sh_r, (1.5 * R, -0.75 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=-1)
    elif arms == "chest":
        a, b = P([(-0.8 * R, top + 0.9 * R), (-0.12 * R, top + 0.85 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=-1)
        a, b = P([(0.8 * R, top + 0.95 * R), (0.16 * R, top + 1.05 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=1)
    elif arms == "chin":
        a, b = P([sh_l, (-1.18 * R, top + 1.75 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=-1)
        a, b = P([(0.8 * R, top + 0.9 * R), (0.3 * R, 0.78 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=-1)
    elif arms == "hold":
        a, b = P([(-0.8 * R, top + 0.95 * R), (-0.25 * R, top + 1.25 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=-1)
        a, b = P([(0.8 * R, top + 0.95 * R), (0.25 * R, top + 1.25 * R)])
        limb(d, a, b, R, T, fill=fill, thumb_side=1)
    elif arms == "none":
        pass
    return {"top": top, "bot": bot}


def seated(d, x, y, R=30, T=None, fill="menthe", facing=1, mouth="smile", eyes="dash",
           brows=None, arm="knee", chair=True, slump=0.0):
    """Side-view seated character. (x, y) = centre of the head. facing=1 → looks right."""
    T = d.base_w if T is None else T
    f = facing
    seat_y = y + 3.0 * R
    hip_x = x - f * 0.15 * R
    # body (side): back on the opposite side of facing
    rot = math.radians(slump) * f
    def P(pts):
        out = []
        cr, sr = math.cos(rot), math.sin(rot)
        for (px, py) in pts:
            px, py = px - hip_x, py - seat_y
            px, py = px * cr - py * sr, px * sr + py * cr
            out.append((px + hip_x, py + seat_y))
        return out
    body = [(x - f * 0.85 * R, seat_y + 0.1 * R), (x - f * 0.98 * R, y + 1.9 * R), (x - f * 0.7 * R, y + 1.05 * R),
            (x, y + 0.9 * R), (x + f * 0.62 * R, y + 1.12 * R), (x + f * 0.78 * R, y + 1.9 * R), (x + f * 0.72 * R, seat_y + 0.05 * R)]
    d.fill(P(_catmull(body + [(x, seat_y + 0.18 * R)], closed=True)), fill)
    d.stroke(P(_catmull(body)))
    hc = P([(x + f * 0.05 * R, y)])[0]
    d.circle(hc[0], hc[1], R, fill=fill)
    face(d, hc[0], hc[1], R, T, mouth=mouth, eyes=eyes, brows=brows, profile=f)
    # legs
    knee = (x + f * 1.75 * R, seat_y + 0.05 * R)
    foot = (x + f * 1.8 * R, seat_y + 1.85 * R)
    lw = 0.24 * R
    d.fill([(x + f * 0.4 * R, seat_y - lw), (knee[0], knee[1] - lw), (knee[0] + f * lw, foot[1]), (knee[0] - f * lw, foot[1]),
            (knee[0] - f * lw, knee[1] + lw), (x + f * 0.4 * R, seat_y + lw)], fill)
    d.line((x + f * 0.72 * R, seat_y - lw), (knee[0] + f * 0.1 * R, knee[1] - lw), bow=0.02)
    d.line((x + f * 0.74 * R, seat_y + lw), (knee[0] - f * lw, knee[1] + lw), bow=0.02)
    d.line((knee[0] + f * lw, knee[1] - lw * 0.6), (foot[0] + f * lw, foot[1]), bow=0.02)
    d.line((knee[0] - f * lw, knee[1] + lw), (foot[0] - f * lw, foot[1]), bow=0.02)
    # foot
    d.path([(foot[0] - f * lw, foot[1]), (foot[0] + f * 0.55 * R, foot[1] + 0.02 * R), (foot[0] + f * 0.62 * R, foot[1] - 0.22 * R),
            (foot[0] + f * lw, foot[1] - 0.25 * R)], smooth=True)
    # arm
    sh = P([(x + f * 0.42 * R, y + 1.35 * R)])[0]
    if arm == "knee":
        limb(d, sh, (x + f * 1.35 * R, seat_y - 0.45 * R), R, T, fill=fill, thumb_side=-f)
    elif arm == "talk":
        limb(d, sh, (x + f * 1.5 * R, y + 1.55 * R), R, T, fill=fill, thumb_side=-f)
    elif arm == "head":
        limb(d, sh, (x + f * 0.75 * R, y + 0.55 * R), R, T, fill=fill, thumb_side=-f)
    # chair
    if chair:
        cx0 = x - f * 1.25 * R
        cx1 = x + f * 1.25 * R
        cw = T * 0.6
        d.line((cx0, seat_y + 0.32 * R), (cx1, seat_y + 0.32 * R), w=cw, bow=0.01)
        d.line((cx0, seat_y + 0.32 * R), (cx0 - f * 0.1 * R, y + 0.9 * R), w=cw, bow=0.01)
        d.line((cx0 + f * 0.1 * R, seat_y + 0.32 * R), (cx0 + f * 0.05 * R, seat_y + 2.0 * R), w=cw, bow=0.01)
        d.line((cx1 - f * 0.12 * R, seat_y + 0.32 * R), (cx1 - f * 0.1 * R, seat_y + 2.0 * R), w=cw, bow=0.01)
    return {"seat_y": seat_y, "floor": seat_y + 2.0 * R}
