"""Calques dessinés au feutre pour la vidéo « Big 3 + 1 : détendre le corps ».

Chaque calque est un Doodle de même taille : les calques se superposent
exactement, et la page les anime séparément (buste qui bascule, poitrine
qui se gonfle, sourcils qui montent).
Sortie : big3_layers.json, { plan: { calque: "<path …/>…" } } plus les pivots.
"""
import json
import math
from doodle import Doodle, seated, limb, face, _catmull
from icons import arrowhead

W, H = 1000, 640


def inner(d: Doodle) -> str:
    s = d.svg()
    return s[s.index(">") + 1: s.rindex("</svg>")].strip()


def new(seed, R):
    T = 0.088 * R
    return Doodle(W, H, seed=seed, width=T, offset=(0.08 * R, 0.065 * R)), T


# ---------------------------------------------------------------------------
# Plan large, de profil : Mme R. assise, tournée vers la droite, et la soignante.
# ---------------------------------------------------------------------------
x, y, R, f = 300, 196, 60, 1
seat_y = y + 3.0 * R
hip = (x - f * 0.15 * R, seat_y)
wide = {}

d, T = new(201, R)  # chaise
cx0, cx1, cw = x - f * 1.25 * R, x + f * 1.25 * R, T * 0.6
d.line((cx0, seat_y + 0.32 * R), (cx1, seat_y + 0.32 * R), w=cw, bow=0.01)
d.line((cx0, seat_y + 0.32 * R), (cx0 - f * 0.18 * R, y + 0.55 * R), w=cw, bow=0.01)
d.line((cx0 + f * 0.1 * R, seat_y + 0.32 * R), (cx0 + f * 0.05 * R, seat_y + 2.0 * R), w=cw, bow=0.01)
d.line((cx1 - f * 0.12 * R, seat_y + 0.32 * R), (cx1 - f * 0.1 * R, seat_y + 2.0 * R), w=cw, bow=0.01)
wide["chair"] = inner(d)

d, T = new(202, R)  # jambes
knee = (x + f * 1.75 * R, seat_y + 0.05 * R)
foot = (x + f * 1.8 * R, seat_y + 1.85 * R)
lw = 0.24 * R
d.fill([(x + f * 0.2 * R, seat_y - lw), (knee[0], knee[1] - lw), (knee[0] + f * lw, foot[1]), (knee[0] - f * lw, foot[1]),
        (knee[0] - f * lw, knee[1] + lw), (x + f * 0.2 * R, seat_y + lw)], "ciel")
d.line((x + f * 0.55 * R, seat_y - lw), (knee[0] + f * 0.1 * R, knee[1] - lw), bow=0.02)
d.line((x + f * 0.6 * R, seat_y + lw), (knee[0] - f * lw, knee[1] + lw), bow=0.02)
d.line((knee[0] + f * lw, knee[1] - lw * 0.6), (foot[0] + f * lw, foot[1]), bow=0.02)
d.line((knee[0] - f * lw, knee[1] + lw), (foot[0] - f * lw, foot[1]), bow=0.02)
d.path([(foot[0] - f * lw, foot[1]), (foot[0] + f * 0.55 * R, foot[1] + 0.02 * R), (foot[0] + f * 0.62 * R, foot[1] - 0.22 * R),
        (foot[0] + f * lw, foot[1] - 0.25 * R)], smooth=True)
d.line((80, seat_y + 2.02 * R), (920, seat_y + 2.02 * R), w=T * 0.7, bow=0.004)  # sol
wide["legs"] = inner(d)

d, T = new(203, R)  # buste, tête, bras : bascule autour de la hanche
body = [(x - f * 0.85 * R, seat_y + 0.1 * R), (x - f * 0.98 * R, y + 1.9 * R), (x - f * 0.7 * R, y + 1.05 * R),
        (x, y + 0.9 * R), (x + f * 0.62 * R, y + 1.12 * R), (x + f * 0.78 * R, y + 1.9 * R), (x + f * 0.72 * R, seat_y + 0.05 * R)]
d.fill(_catmull(body + [(x, seat_y + 0.18 * R)], closed=True), "ciel")
d.stroke(_catmull(body))
hc = (x + f * 0.05 * R, y)
d.circle(hc[0], hc[1], R, fill="ciel")
limb(d, (x + f * 0.4 * R, y + 1.35 * R), (x + f * 1.05 * R, seat_y - 0.35 * R), R, T, fill="ciel", thumb_side=-f)
wide["upper"] = inner(d)

# visage de profil, en calques séparés
ex = hc[0] + f * 0.42 * R
ey = hc[1] - 0.06 * R
d, T = new(204, R)
d.line((ex, ey - 0.12 * R), (ex, ey + 0.1 * R), w=T * 0.95, bow=0.02)
wide["eye"] = inner(d)
d, T = new(205, R)
d.arc(ex, ey - 0.32 * R + 0.1 * R, 0.14 * R, 210, 330, w=T * 0.8)
wide["brow"] = inner(d)
mx, my = hc[0] + f * 0.42 * R, hc[1] + 0.40 * R
d, T = new(206, R)
d.line((mx - 0.2 * R, my), (mx + 0.08 * R, my - 0.01 * R), w=T * 0.9, bow=0.02)
wide["mouth_flat"] = inner(d)
d, T = new(207, R)
d.arc(mx - f * 0.08 * R, my - 0.12 * R, 0.16 * R, 30, 150, w=T * 0.9)
wide["mouth_smile"] = inner(d)

# la soignante, assise en face, tournée vers Mme R.
d, T = new(208, R)
seated(d, 720, y, R=R, T=T, fill="sauge", facing=-1, arm="talk", mouth="smile")
wide["nurse"] = inner(d)

# flèche « en arrière », dessinée au-dessus de la tête
d, T = new(209, R)
d.path([(x + 0.3 * R, y - 1.45 * R), (x - 0.4 * R, y - 1.55 * R), (x - 1.05 * R, y - 1.3 * R)], w=T * 0.85)
arrowhead(d, (x - 1.1 * R, y - 1.27 * R), (-1, 0.35), 0.2 * R, w=T * 0.85)
wide["arrow_back"] = inner(d)

# bulle de la soignante, au-dessus d'elle
d, T = new(210, R)
d.rrect(560, 12, 400, 112, r=26, wd=T * 0.85, fill="#ffffff")
d.path([(800, 122), (790, 150), (770, 122)], w=T * 0.85, smooth=False)
d.fill([(772, 120), (790, 148), (798, 120)], "#ffffff", offset=(0, 0))
wide["bubble"] = inner(d)

pivots = {"wide_hip": hip, "wide_head": hc, "wide_brow": (ex, ey - 0.22 * R), "wide_mouth": (mx, my)}

# ---------------------------------------------------------------------------
# Plan rapproché de face : le buste qui respire.
# ---------------------------------------------------------------------------
bx, by, BR = 500, 190, 86
top, bot = 0.93 * BR, 0.93 * BR + 2.2 * BR
bust = {}
d, T = new(211, BR)
pts = [(-1.0 * BR, bot), (-1.02 * BR, top + 1.1 * BR), (-0.78 * BR, top + 0.28 * BR), (-0.35 * BR, top + 0.02 * BR),
       (0, top - 0.02 * BR), (0.35 * BR, top + 0.02 * BR), (0.78 * BR, top + 0.28 * BR), (1.02 * BR, top + 1.1 * BR), (1.0 * BR, bot)]
P = [(bx + px, by + py) for px, py in pts]
d.fill(_catmull(P + [(bx, by + bot + 0.02 * BR)], closed=True), "ciel")
d.stroke(_catmull(P))
d.line((bx - 1.0 * BR, by + bot), (bx + 1.0 * BR, by + bot), bow=0.02)
bust["body"] = inner(d)
d, T = new(212, BR)
for sh, hd, ts in (((-0.8 * BR, top + 0.42 * BR), (-1.38 * BR, top + 1.6 * BR), -1), ((0.8 * BR, top + 0.42 * BR), (1.38 * BR, top + 1.6 * BR), 1)):
    limb(d, (bx + sh[0], by + sh[1]), (bx + hd[0], by + hd[1]), BR, T, fill="ciel", thumb_side=ts)
bust["arms"] = inner(d)
d, T = new(213, BR)
d.circle(bx, by, BR, fill="ciel")
face(d, bx, by, BR, T, mouth="small", eyes="closed")
bust["head"] = inner(d)
# souffle : 3 traits ondulés qui partent du nez vers la droite
d, T = new(214, BR)
for k, (yy, ln) in enumerate(((by + 0.18 * BR, 1.0), (by + 0.42 * BR, 1.2), (by + 0.66 * BR, 0.9))):
    x0 = bx + 1.25 * BR
    d.path([(x0, yy), (x0 + 0.35 * BR * ln, yy - 0.1 * BR), (x0 + 0.7 * BR * ln, yy + 0.04 * BR), (x0 + 1.05 * BR * ln, yy - 0.08 * BR)],
           w=T * 0.75)
bust["air_out"] = inner(d)
pivots.update({"bust_base": (bx, by + bot), "bust_air": (bx + 1.25 * BR, by + 0.4 * BR)})

# ---------------------------------------------------------------------------
# Gros plan de face : le visage (sourire, sourcils).
# ---------------------------------------------------------------------------
fx, fy, FR = 500, 340, 205
head = {}
d, T = new(221, FR)
d.circle(fx, fy, FR, fill="ciel")
head["head"] = inner(d)
d, T = new(222, FR)
eyx = 0.33 * FR
eyy = fy - 0.06 * FR
for sx in (-1, 1):
    d.line((fx + sx * eyx, eyy - 0.12 * FR), (fx + sx * eyx, eyy + 0.1 * FR), w=T * 0.95, bow=0.02)
head["eyes"] = inner(d)
d, T = new(223, FR)
for sx in (-1, 1):
    d.arc(fx + sx * eyx, eyy - 0.32 * FR + 0.12 * FR, 0.15 * FR, 212, 328, w=T * 0.8)
head["brows"] = inner(d)
# petits traits de mouvement au-dessus des sourcils, montrés pendant le geste
d, T = new(224, FR)
for sx in (-1, 1):
    bxx = fx + sx * eyx
    d.line((bxx - 0.17 * FR, eyy - 0.66 * FR), (bxx - 0.22 * FR, eyy - 0.78 * FR), w=T * 0.6)
    d.line((bxx, eyy - 0.7 * FR), (bxx, eyy - 0.83 * FR), w=T * 0.6)
    d.line((bxx + 0.17 * FR, eyy - 0.66 * FR), (bxx + 0.22 * FR, eyy - 0.78 * FR), w=T * 0.6)
head["brow_marks"] = inner(d)
pivots.update({"face_mouth": (fx, fy + 0.40 * FR), "face_R": FR, "face_T": 0.088 * FR})

out = {"W": W, "H": H, "wide": wide, "bust": bust, "head": head, "pivots": pivots}
from pathlib import Path
out_dir = Path(__file__).parent / "out"
out_dir.mkdir(exist_ok=True)
with open(out_dir / "big3_layers.json", "w") as fh:
    json.dump(out, fh)
print({k: len(v) for k, v in out.items() if isinstance(v, dict)})
