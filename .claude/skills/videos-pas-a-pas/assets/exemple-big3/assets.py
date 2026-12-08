"""Calques dessinés au feutre pour la vidéo « Big 3 + 1 : détendre le corps ».

4 décors de même taille (W x H) :
- couloir : Mme R. et le soignant assis de profil, la porte de la salle à manger ;
- bustes : les 2 de face, pour respirer ;
- visages : les 2 en gros plan, pour le sourire et les sourcils ;
- repas : Mme R. à table avec 2 autres personnes.
Chaque personnage est découpé en calques (chaise, jambes, buste, visage) que la page anime.
Sortie : out/layers.json.
"""
import json
import math
from pathlib import Path

from doodle import Doodle, _catmull, face, limb
from icons import arrowhead

W, H = 1600, 760
FLOOR = 660
layers: dict[str, dict[str, str]] = {}
pivots: dict[str, object] = {}
seed = [300]


def inner(d: Doodle) -> str:
    s = d.svg()
    return s[s.index(">") + 1: s.rindex("</svg>")].strip()


def new(R):
    seed[0] += 1
    T = 0.088 * R
    return Doodle(W, H, seed=seed[0], width=T, offset=(0.08 * R, 0.065 * R)), T


def zigzag(d, x0, y0, ang, n=4, step=14, amp=9, w=None):
    """Petit trait en zigzag, orienté selon ang (degrés)."""
    a = math.radians(ang)
    ux, uy = math.cos(a), math.sin(a)
    px, py = -uy, ux
    pts = [(x0 + ux * step * i + px * amp * (1 if i % 2 else -1), y0 + uy * step * i + py * amp * (1 if i % 2 else -1)) for i in range(n + 1)]
    d.path(pts, w=w, smooth=False)


def seated_layers(scene, name, x, y, R, f, fill, chair=True):
    """Personne assise de profil, découpée : chaise, jambes, haut du corps, œil, sourcil, bouches."""
    out = {}
    seat_y = y + 3.0 * R
    if chair:
        d, T = new(R)
        cx0, cx1, cw = x - f * 1.25 * R, x + f * 1.25 * R, T * 0.6
        d.line((cx0, seat_y + 0.32 * R), (cx1, seat_y + 0.32 * R), w=cw, bow=0.01)
        d.line((cx0, seat_y + 0.32 * R), (cx0 - f * 0.18 * R, y + 0.55 * R), w=cw, bow=0.01)
        d.line((cx0 + f * 0.1 * R, seat_y + 0.32 * R), (cx0 + f * 0.05 * R, seat_y + 2.0 * R), w=cw, bow=0.01)
        d.line((cx1 - f * 0.12 * R, seat_y + 0.32 * R), (cx1 - f * 0.1 * R, seat_y + 2.0 * R), w=cw, bow=0.01)
        out["chair"] = inner(d)
    d, T = new(R)
    knee = (x + f * 1.75 * R, seat_y + 0.05 * R)
    foot = (x + f * 1.8 * R, seat_y + 1.85 * R)
    lw = 0.24 * R
    d.fill([(x + f * 0.2 * R, seat_y - lw), (knee[0], knee[1] - lw), (knee[0] + f * lw, foot[1]), (knee[0] - f * lw, foot[1]),
            (knee[0] - f * lw, knee[1] + lw), (x + f * 0.2 * R, seat_y + lw)], fill)
    d.line((x + f * 0.55 * R, seat_y - lw), (knee[0] + f * 0.1 * R, knee[1] - lw), bow=0.02)
    d.line((x + f * 0.6 * R, seat_y + lw), (knee[0] - f * lw, knee[1] + lw), bow=0.02)
    d.line((knee[0] + f * lw, knee[1] - lw * 0.6), (foot[0] + f * lw, foot[1]), bow=0.02)
    d.line((knee[0] - f * lw, knee[1] + lw), (foot[0] - f * lw, foot[1]), bow=0.02)
    d.path([(foot[0] - f * lw, foot[1]), (foot[0] + f * 0.55 * R, foot[1] + 0.02 * R), (foot[0] + f * 0.62 * R, foot[1] - 0.22 * R),
            (foot[0] + f * lw, foot[1] - 0.25 * R)], smooth=True)
    out["legs"] = inner(d)
    d, T = new(R)
    body = [(x - f * 0.85 * R, seat_y + 0.1 * R), (x - f * 0.98 * R, y + 1.9 * R), (x - f * 0.7 * R, y + 1.05 * R),
            (x, y + 0.9 * R), (x + f * 0.62 * R, y + 1.12 * R), (x + f * 0.78 * R, y + 1.9 * R), (x + f * 0.72 * R, seat_y + 0.05 * R)]
    d.fill(_catmull(body + [(x, seat_y + 0.18 * R)], closed=True), fill)
    d.stroke(_catmull(body))
    hc = (x + f * 0.05 * R, y)
    d.circle(hc[0], hc[1], R, fill=fill)
    limb(d, (x + f * 0.4 * R, y + 1.35 * R), (x + f * 1.05 * R, seat_y - 0.35 * R), R, T, fill=fill, thumb_side=-f)
    out["upper"] = inner(d)
    ex, ey = hc[0] + f * 0.42 * R, hc[1] - 0.06 * R
    d, T = new(R)
    d.line((ex, ey - 0.12 * R), (ex, ey + 0.1 * R), w=T * 0.95, bow=0.02)
    out["eye"] = inner(d)
    d, T = new(R)
    d.arc(ex, ey - 0.22 * R, 0.14 * R, 210, 330, w=T * 0.8)
    out["brow"] = inner(d)
    mx, my = hc[0] + f * 0.42 * R, hc[1] + 0.40 * R
    d, T = new(R)
    d.line((mx - f * 0.2 * R, my), (mx + f * 0.08 * R, my - 0.01 * R), w=T * 0.9, bow=0.02)
    out["mouth_flat"] = inner(d)
    d, T = new(R)
    d.arc(mx - f * 0.08 * R, my - 0.12 * R, 0.16 * R, 30, 150, w=T * 0.9)
    out["mouth_smile"] = inner(d)
    for k, v in out.items():
        layers.setdefault(scene, {})[f"{name}_{k}"] = v
    pivots[f"{scene}_{name}"] = {"hip": (x - f * 0.15 * R, seat_y), "head": hc, "f": f}
    return hc


def bubble(scene, name, x, y, w, h, tail, R):
    d, T = new(R)
    d.rrect(x, y, w, h, r=28, wd=T * 0.85, fill="#ffffff")
    tx, ty = tail
    base = x + w * 0.5 if abs(tx - (x + w * 0.5)) < w * 0.3 else (x + w * 0.3 if tx < x + w / 2 else x + w * 0.7)
    d.fill([(base - 22, y + h - 4), (tx, ty), (base + 10, y + h - 4)], "#ffffff", offset=(0, 0), scale=1.0)
    d.path([(base - 22, y + h - 2), (tx, ty), (base + 10, y + h - 2)], w=T * 0.85, smooth=False)
    layers.setdefault(scene, {})[name] = inner(d)
    pivots[f"{scene}_{name}"] = {"cx": x + w / 2, "cy": y + h / 2}


# ---------------------------------------------------------------------------
# Couloir : Mme R. à gauche, tournée vers la droite ; le soignant à droite.
# ---------------------------------------------------------------------------
R = 64
y = FLOOR - 5 * R
d, T = new(R)  # porte de la salle à manger, derrière Mme R., et le sol
d.fill([(130, 170), (330, 170), (330, FLOOR), (130, FLOOR)], "gris")
d.path([(118, FLOOR), (118, 156), (342, 156), (342, FLOOR)], smooth=False)
d.line((150, 300), (150, 520), w=T * 0.5)  # chambranle intérieur
d.rrect(112, 92, 236, 46, r=8, wd=T * 0.6, fill="#ffffff")
d.line((40, FLOOR), (1560, FLOOR), w=T * 0.7, bow=0.003)
layers.setdefault("couloir", {})["decor"] = inner(d)
d, T = new(R)  # brouhaha : 3 petites bulles griffonnées au-dessus de la porte
for bx, by, bw in ((362, 120, 92), (420, 196, 74), (350, 262, 66)):
    d.rrect(bx, by, bw, 46, r=18, wd=T * 0.55, fill="#ffffff")
    d.path([(bx + 14, by + 24), (bx + bw * 0.4, by + 16), (bx + bw * 0.6, by + 30), (bx + bw - 14, by + 20)], w=T * 0.45)
layers["couloir"]["chatter"] = inner(d)
seated_layers("couloir", "mme", 600, y, R, 1, "ciel")
seated_layers("couloir", "inf", 1080, y, R, -1, "sauge")
d, T = new(R)  # tension : 3 zigzags autour de la tête de Mme R.
hx, hy = pivots["couloir_mme"]["head"]
for k, (dx, dy, ang) in enumerate(((-1.55, -0.55, -120), (-0.2, -1.6, -90), (1.25, -1.15, -50))):
    dz, _ = new(R)
    zigzag(dz, hx + dx * R, hy + dy * R, ang, w=T * 0.7)
    layers["couloir"][f"zz{k}"] = inner(dz)
bubble("couloir", "bulle_inf", 900, 92, 470, 118, (1068, 262), R)
bubble("couloir", "bulle_mme", 470, 140, 250, 84, (590, 262), R)

# ---------------------------------------------------------------------------
# Bustes de face, côte à côte : respirer ensemble.
# ---------------------------------------------------------------------------
BR = 92


def bust(name, bx, by, fill, side):
    top = 0.93 * BR
    bot = H + 40 - by
    pts = [(-1.0 * BR, bot), (-1.02 * BR, top + 1.1 * BR), (-0.78 * BR, top + 0.28 * BR), (-0.35 * BR, top + 0.02 * BR),
           (0, top - 0.02 * BR), (0.35 * BR, top + 0.02 * BR), (0.78 * BR, top + 0.28 * BR), (1.02 * BR, top + 1.1 * BR), (1.0 * BR, bot)]
    P = [(bx + px, by + py) for px, py in pts]
    d, T = new(BR)
    d.fill(_catmull(P + [(bx, by + bot)], closed=True), fill)
    d.stroke(_catmull(P))
    layers.setdefault("bustes", {})[f"{name}_body"] = inner(d)
    d, T = new(BR)
    for sh, hd, ts in (((-0.8 * BR, top + 0.42 * BR), (-1.3 * BR, top + 2.6 * BR), -1), ((0.8 * BR, top + 0.42 * BR), (1.3 * BR, top + 2.6 * BR), 1)):
        limb(d, (bx + sh[0], by + sh[1]), (bx + hd[0], by + hd[1]), BR, T, fill=fill, hand=False, thumb_side=ts)
    d.circle(bx, by, BR, fill=fill)
    face(d, bx, by, BR, T, mouth="small", eyes="closed")
    layers["bustes"][f"{name}_up"] = inner(d)
    d, T = new(BR)
    for yy, ln in ((by + 0.2 * BR, 1.0), (by + 0.45 * BR, 1.2), (by + 0.7 * BR, 0.9)):
        x0 = bx + side * 1.22 * BR
        d.path([(x0, yy), (x0 + side * 0.35 * BR * ln, yy - 0.1 * BR), (x0 + side * 0.7 * BR * ln, yy + 0.04 * BR),
                (x0 + side * 1.0 * BR * ln, yy - 0.08 * BR)], w=T * 0.75)
    layers["bustes"][f"{name}_air"] = inner(d)
    pivots[f"bustes_{name}"] = {"base": (bx, by + 2.4 * BR), "head": (bx, by), "side": side}


bust("mme", 520, 250, "ciel", -1)
bust("inf", 1080, 250, "sauge", 1)
for k, (dx, dy, ang) in enumerate(((-1.5, -0.7, -125), (1.25, -1.2, -55))):
    dz, T = new(BR)
    zigzag(dz, 520 + dx * BR, 250 + dy * BR, ang, w=T * 0.7)
    layers["bustes"][f"zz{k + 1}"] = inner(dz)

# ---------------------------------------------------------------------------
# Visages en gros plan, côte à côte : sourire et sourcils.
# ---------------------------------------------------------------------------
FR = 168


def big_face(name, fx, fy, fill):
    d, T = new(FR)
    top = 0.93 * FR
    pts = [(-1.15 * FR, H + 60 - fy), (-1.05 * FR, top + 0.55 * FR), (-0.62 * FR, top + 0.08 * FR), (0, top - 0.02 * FR),
           (0.62 * FR, top + 0.08 * FR), (1.05 * FR, top + 0.55 * FR), (1.15 * FR, H + 60 - fy)]
    P = [(fx + px, fy + py) for px, py in pts]
    d.fill(_catmull(P, closed=True), fill)
    d.stroke(_catmull(P))
    d.circle(fx, fy, FR, fill=fill)
    layers.setdefault("visages", {})[f"{name}_head"] = inner(d)
    d, T = new(FR)
    ex, ey = 0.33 * FR, fy - 0.06 * FR
    for sx in (-1, 1):
        d.line((fx + sx * ex, ey - 0.12 * FR), (fx + sx * ex, ey + 0.1 * FR), w=T * 0.95, bow=0.02)
    layers["visages"][f"{name}_eyes"] = inner(d)
    d, T = new(FR)
    for sx in (-1, 1):
        d.arc(fx + sx * ex, ey - 0.2 * FR, 0.15 * FR, 214, 326, w=T * 0.8)
    layers["visages"][f"{name}_brows"] = inner(d)
    d, T = new(FR)
    for sx in (-1, 1):
        bx = fx + sx * ex
        d.line((bx - 0.17 * FR, ey - 0.58 * FR), (bx - 0.22 * FR, ey - 0.7 * FR), w=T * 0.55)
        d.line((bx, ey - 0.62 * FR), (bx, ey - 0.75 * FR), w=T * 0.55)
        d.line((bx + 0.17 * FR, ey - 0.58 * FR), (bx + 0.22 * FR, ey - 0.7 * FR), w=T * 0.55)
    layers["visages"][f"{name}_marks"] = inner(d)
    pivots[f"visages_{name}"] = {"mouth": (fx, fy + 0.40 * FR), "R": FR, "T": 0.088 * FR}


big_face("mme", 520, 330, "ciel")
big_face("inf", 1080, 330, "sauge")
dz, T = new(FR)
zigzag(dz, 520 + 0.95 * FR, 330 - 1.02 * FR, -40, w=T * 0.6, step=18, amp=11)
layers["visages"]["zz2"] = inner(dz)

# ---------------------------------------------------------------------------
# Repas : Mme R. à table, 2 autres personnes.
# ---------------------------------------------------------------------------
R = 64
y = FLOOR - 5 * R
d, T = new(R)  # personne de face derrière la table
bxx, byy, PR = 800, y + 0.1 * R, 60
top = 0.93 * PR
pts = [(-1.0 * PR, 2.55 * PR), (-1.02 * PR, top + 1.1 * PR), (-0.78 * PR, top + 0.28 * PR), (0, top - 0.02 * PR),
       (0.78 * PR, top + 0.28 * PR), (1.02 * PR, top + 1.1 * PR), (1.0 * PR, 2.55 * PR)]
P = [(bxx + px, byy + py) for px, py in pts]
d.fill(_catmull(P, closed=True), "gris")
d.stroke(_catmull(P))
d.circle(bxx, byy, PR, fill="gris")
face(d, bxx, byy, PR, T, mouth="smile", eyes="dash")
layers.setdefault("repas", {})["face"] = inner(d)
seated_layers("repas", "mme", 470, y, R, 1, "ciel")
seated_layers("repas", "voisin", 1130, y, R, -1, "menthe")
d, T = new(R)  # table, assiettes, sol
ty = y + 2.35 * R
d.rrect(560, ty, 480, 34, r=8, wd=T * 0.85, fill="#ffffff")
d.line((600, ty + 34), (600, FLOOR), w=T * 0.8)
d.line((1000, ty + 34), (1000, FLOOR), w=T * 0.8)
for px in (650, 800, 950):
    d.circle(px, ty - 6, 34, w=T * 0.6, ry=8)
d.line((40, FLOOR), (1560, FLOOR), w=T * 0.7, bow=0.003)
layers["repas"]["table"] = inner(d)
bubble("repas", "bulle", 860, 96, 280, 92, (830, y - 40), R)
d, T = new(R)  # petites bulles griffonnées du voisin
d.rrect(1190, 150, 120, 52, r=18, wd=T * 0.55, fill="#ffffff")
d.path([(1206, 178), (1240, 168), (1268, 184), (1294, 172)], w=T * 0.45)
layers["repas"]["chatter"] = inner(d)

out = Path(__file__).parent / "out"
out.mkdir(exist_ok=True)
json.dump({"W": W, "H": H, "layers": layers, "pivots": pivots}, open(out / "layers.json", "w"))
print({k: len(v) for k, v in layers.items()})
