"""Prépare les images de la vidéo « Big 3 + 1 : détendre le corps », pour chaque format.

Les personnes sont peintes à la gouache dans le dépôt du village (`illustrations/gouache/scenes/table_commun.py`), une image par
geste, tournées vers la droite, à 880 pixels par mètre. Elles sont rangées dans `personnes/`. Ce programme les met à l'échelle
du plan, les retourne, et fabrique les images entre 2 gestes :
- se pencher en arrière : 5 postures peintes, 31 images ;
- respirer : 1 posture peinte, 21 images, le ventre qui avance et les épaules qui montent un peu.
Sortie : out/<format>/*.webp et out/plans.json.
"""
import json
import shutil
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ICI = Path(__file__).parent
GENS, OUT = ICI / "personnes", ICI / "out"
PXM, BASSIN, SOL = 880, 430, 1215          # l'échelle des images peintes, la place du bassin et du sol sur leur page
PAS, SOUFFLES = 30, 20
PENCHES = (0, 2, 4, 6, 7)                  # les postures peintes, sur 7 : du dos raide au dos contre le dossier
RECUL_CHAISE = 20                          # la chaise, un peu en arrière : le dos la touche à la fin du geste
MINES = ("haut-hauts-ouverts", "haut-fronces-ouverts", "haut-inquiets-ouverts", "haut-calmes-fermes", "haut-inquiets-fermes", "haut-doux-ouverts", "haut-doux-fermes",
         "bouche-sourire", "bouche-parle", "bouche-o", "bouche-serree", "bouche-ouverte")

# e : l'échelle de chaque plan. x : le bassin de chaque personne. sol : la ligne des pieds.
FORMATS = {
    "large": dict(W=1920, H=1080, couloir=dict(e=.43, sol=872, mme=770, soignant=1440, porte=(200, 838, .60)),
                  souffle=dict(e=.93, sol=1312, mme=430, soignant=1490, panneau=(80, 112, 1840, 918)),
                  visages=dict(e=.84, panneaux=((80, 112, 940, 918), (980, 112, 1840, 918)), haut=46),
                  repas=dict(e=.50, sol=888, x=960, fond=.96)),
    "portrait": dict(W=1080, H=1180, couloir=dict(e=.375, sol=790, mme=392, soignant=940, porte=(18, 762, .52)),
                     souffle=dict(e=.60, sol=950, mme=232, soignant=848, panneau=(40, 166, 1040, 806)),
                     visages=dict(e=.78, panneaux=((40, 166, 530, 806), (550, 166, 1040, 806)), haut=40),
                     repas=dict(e=.42, sol=795, x=540, fond=.95)),
}


@lru_cache(None)
def fiche(nom):
    return json.loads((GENS / f"{nom}.json").read_text())


@lru_cache(64)
def page(nom, boite, L, H, e):
    """Une image peinte, à sa place sur sa page, à l'échelle e ; les couleurs sont multipliées par la transparence."""
    im = Image.new("RGBA", (L, H))
    im.paste(Image.open(GENS / f"{nom}.webp").convert("RGBA"), tuple(int(v) for v in boite[:2]))
    return np.asarray(im.convert("RGBa").resize((round(L * e), round(H * e)), Image.LANCZOS), np.float32) / 255


def geste(qui, g, L, H, e):
    return page(f"{qui}-{g}", tuple(fiche(f"{qui}-{g}")["image"]), L, H, e)


def poser(fond, a):
    fond *= 1 - a[..., 3:]
    fond += a


def flou(a, r):
    return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255


def voile(couleur, a):
    c = np.array([int(couleur[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    return np.dstack([np.broadcast_to(c, (*a.shape, 3)) * a[..., None], a])


def ombre_au_sol(fond, e, sol, *ellipses):
    im = Image.new("L", fond.shape[1::-1], 0)
    d = ImageDraw.Draw(im)
    for x, rx, ry in ellipses:
        d.ellipse(((x - rx) * e, (sol - ry) * e, (x + rx) * e, (sol + ry) * e), fill=255)
    poser(fond, voile("#5F8294", flou(np.asarray(im, np.float32) / 255, 9 * e) * .42))


def glisser(a, d, axe):
    """L'image décalée de d pixels le long d'un axe, d changeant d'un point à l'autre."""
    n = a.shape[axe]
    s = np.clip(np.arange(n, dtype=np.float32).reshape((-1, 1) if axe == 0 else (1, -1)) - d, 0, n - 1.001)
    i = s.astype(int)
    f = (s - i)[..., None]
    return np.take_along_axis(a, i[..., None], axe) * (1 - f) + np.take_along_axis(a, i[..., None] + 1, axe) * f


doux = lambda u: np.clip(u, 0, 1) ** 2 * (3 - 2 * np.clip(u, 0, 1))


def penche(qui, u, L, H, e):
    """La personne entre 2 postures peintes : la plus proche, dont le buste glisse de ce qui manque. Rend (image, place de la tête)."""
    us = np.array(PENCHES) / PENCHES[-1]
    tetes = np.array([fiche(f"{qui}-penche{k}")["tete"][:2] for k in PENCHES])
    vise = np.array([np.interp(u, us, tetes[:, i]) for i in (0, 1)])
    i = int(np.clip(np.searchsorted(us, u, side="right") - 1, 0, len(us) - 2))
    v = (u - us[i]) / (us[i + 1] - us[i])
    k = float(doux((v - .35) / .30))                         # au milieu, une posture passe dans l'autre
    y = np.arange(round(H * e), dtype=np.float32)[:, None] / e
    out = 0
    for j, part in ((i, 1 - k), (i + 1, k)):
        if part > 0:
            a = geste(qui, f"penche{PENCHES[j]}", L, H, e)
            d = vise - tetes[j]
            h = np.clip((720 - y) / (720 - tetes[j][1]), 0, 1.15)             # 0 au bassin, 1 à la bouche
            a = glisser(a, np.broadcast_to(d[0] * e * h, a.shape[:2]), 1)
            out = out + part * glisser(a, np.broadcast_to(d[1] * e * np.minimum(h, 1), a.shape[:2]), 0)
    return out, vise


def souffle(qui, air, L, H, e):
    """La personne, le dos contre le dossier, une main sur le ventre : il avance à l'inspiration, les épaules montent à peine."""
    a = geste(qui, "ventre_recul", L, H, e)
    y, x = np.mgrid[:a.shape[0], :a.shape[1]].astype(np.float32) / e
    ventre = 24 * air * np.exp(-((y - 590) / 88) ** 2) * doux((x - 300) / 190) * doux((690 - x) / 110)
    epaules = -7 * air * doux((y - 222) / 50) * doux((520 - y) / 200)
    return glisser(glisser(a, ventre * e, 1), epaules * e, 0)


def ecrire(dossier, nom, a, retourne=False, origine=(0, 0)):
    """Écrit l'image rognée ; rend [nom, x, y] : la place de son coin, comptée depuis `origine`."""
    if retourne:
        a = a[:, ::-1]
    m = np.argwhere(a[..., 3] > .004)
    (y0, x0), (y1, x1) = m.min(0), m.max(0) + 1
    a = a[y0:y1, x0:x1]
    c = np.dstack([np.clip(a[..., :3] / np.maximum(a[..., 3:], 1e-4), 0, 1), a[..., 3]])
    Image.fromarray((c * 255 + .5).astype(np.uint8), "RGBA").save(dossier / f"{nom}.webp", quality=92, method=4, exact=False)
    return [nom, int(x0) - round(origine[0]), int(y0) - round(origine[1])]


def mines(dossier, qui, famille, prefixe, e, L, H, retourne, origine):
    """Les pièces du visage, à poser sur la mine calme ; leur place suit la tête : `ref` dit où elle est sur l'image d'origine."""
    m, out = fiche(f"{qui}-{famille}mines"), {}
    for nom in MINES:
        if nom in m:
            a = page(f"{qui}-{famille}{nom}", tuple(m[nom]), L, H, e)
            out[nom] = ecrire(dossier, f"{prefixe}-{nom}", a, retourne, origine)
    return out


def plans(nom, F):
    dossier = OUT / nom
    dossier.mkdir(parents=True, exist_ok=True)
    P = dict(W=F["W"], H=F["H"])
    L, H = 1120, 1310

    # le couloir : la porte, les chaises, les 2 personnes qui se penchent
    c = F["couloir"]
    e = c["e"]
    mb = fiche("mobilier")
    x, y, k = c["porte"]
    im = Image.open(GENS / "porte.webp")
    im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).save(dossier / "porte.webp", quality=92)
    P["couloir"] = dict(c, porte=["porte", x, round(y - im.height * k)], porte_taille=[round(im.width * k), round(im.height * k)], gens={})
    for qui, r in (("mme", False), ("soignant", True)):
        o = ((L - BASSIN) * e if r else BASSIN * e, SOL * e)
        ch = np.zeros((round(H * e), round(L * e), 4), np.float32)
        ombre_au_sol(ch, e, SOL, (445, 320, 44))
        chaise = page("chaise", tuple(mb["chaise"]), L, H, e)
        poser(ch, np.roll(chaise, -round(RECUL_CHAISE * e), 1))
        g = dict(chaise=ecrire(dossier, f"chaise-{qui}", ch, r, o), images=[], tetes=[])
        for i in range(PAS + 1):
            a, t = penche(qui, i / PAS, L, H, e)
            g["images"].append(ecrire(dossier, f"{qui}-penche-{i:02d}", a, r, o))
            g["tetes"].append([round(float((t[0] - BASSIN) * e * (-1 if r else 1)), 2), round(float((t[1] - SOL) * e), 2)])
        g["mines"] = mines(dossier, qui, "", f"{qui}-c", e, L, H, r, o)
        ref = fiche(f"{qui}-penche7" if qui == "mme" else f"{qui}-penche0")["tete"]                  # la posture sur laquelle les mines sont peintes
        g["ref"] = [round((ref[0] - BASSIN) * e * (-1 if r else 1), 2), round((ref[1] - SOL) * e, 2)]
        P["couloir"]["gens"][qui] = g
    # le soignant arrive en marchant
    Hd = 1810
    o = ((L - BASSIN) * e, 1715 * e)
    P["couloir"]["marche"] = [ecrire(dossier, f"soignant-{g}", geste("soignant", g, L, Hd, e), True, o) for g in ("debout_marche1", "debout", "debout_marche2")]

    # le souffle : les mêmes, de plus près
    c = F["souffle"]
    e = c["e"]
    P["souffle"] = dict(c, gens={})
    for qui, r in (("mme", False), ("soignant", True)):
        o = ((L - BASSIN) * e if r else BASSIN * e, SOL * e)
        ch = np.roll(page("chaise", tuple(mb["chaise"]), L, H, e), -round(RECUL_CHAISE * e), 1)
        t = fiche(f"{qui}-ventre_recul")["tete"]
        ref = fiche(f"{qui}-penche7" if qui == "mme" else f"{qui}-penche0")["tete"]
        s = -1 if r else 1
        P["souffle"]["gens"][qui] = dict(
            chaise=ecrire(dossier, f"chaise-{qui}-s", ch, r, o), images=[ecrire(dossier, f"{qui}-souffle-{i:02d}", souffle(qui, i / SOUFFLES, L, H, e), r, o) for i in range(SOUFFLES + 1)],
            mines=mines(dossier, qui, "", f"{qui}-s", e, L, H, r, o), tetes=[round((t[0] - BASSIN) * e * s, 2), round((t[1] - SOL) * e, 2)],
            ref=[round((ref[0] - BASSIN) * e * s, 2), round((ref[1] - SOL) * e, 2)], monte=round(-7 * e, 2))

    # les visages, en gros plan
    c = F["visages"]
    e = c["e"]
    P["visages"] = dict(c, gens={})
    for qui, r in (("mme", False), ("soignant", True)):
        f = fiche(f"{qui}-penche7_gros")
        t, Lg, Hg = f["tete"], 1160, 1360
        o = ((Lg - t[0]) * e if r else t[0] * e, f["image"][1] * e)                                  # l'origine : au-dessus de la bouche, en haut des cheveux
        P["visages"]["gens"][qui] = dict(image=ecrire(dossier, f"{qui}-gros", geste(qui, "penche7_gros", Lg, Hg, e), r, o), mines=mines(dossier, qui, "gros", f"{qui}-g", e, Lg, Hg, r, o))

    # le repas : 2 personnes assises à table, une debout derrière
    c = F["repas"]
    e = c["e"]
    Lt, Ht, mil = 1760, 1310, mb["milieu_table"][0]
    devant = np.zeros((round(Ht * e), round(2 * mil * e), 4), np.float32)
    ombre_au_sol(devant, e, SOL, (445, 320, 44), (mil, 300, 40), (2 * mil - 445, 320, 44))
    mains = np.zeros_like(devant)
    P["repas"] = dict(c, gens={})
    for qui, r in (("mme", False), ("voisin", True)):
        pl = np.zeros_like(devant)
        for a in (np.roll(page("chaise", tuple(mb["chaise"]), L, H, e), -round(RECUL_CHAISE * e), 1), geste(qui, "posees", L, H, e)):
            q = np.zeros_like(devant)
            q[:, :a.shape[1]] = a
            poser(pl, q)
        m = np.zeros_like(devant)
        a = page(f"{qui}-posees-table", tuple(fiche(f"{qui}-posees")["table"]), L, H, e)
        m[:, :a.shape[1]] = a
        poser(devant, pl[:, ::-1] if r else pl)
        poser(mains, m[:, ::-1] if r else m)
        ref = fiche(f"{qui}-penche7" if qui == "mme" else f"{qui}-posees")["tete"]
        t, s = fiche(f"{qui}-posees")["tete"], -1 if r else 1
        o = ((L - mil) * e if r else mil * e, SOL * e)
        P["repas"]["gens"][qui] = dict(mines=mines(dossier, qui, "", f"{qui}-r", e, L, H, r, o), tetes=[round((t[0] - mil) * e * s, 2), round((t[1] - SOL) * e, 2)],
                                       ref=[round((ref[0] - mil) * e * s, 2), round((ref[1] - SOL) * e, 2)])
    table = np.zeros_like(devant)
    for n in ("table", "couverts"):
        a = page(n, tuple(mb[n]), Lt, Ht, e)[:, :devant.shape[1]]
        q = np.zeros_like(devant)
        q[:, :a.shape[1]] = a
        poser(table, q)
    poser(devant, table)
    poser(devant, voile("#6B4A2E", np.roll(flou(mains[..., 3], 6 * e), round(7 * e), 0) * .35 * table[..., 3]))
    poser(devant, mains)
    P["repas"]["devant"] = ecrire(dossier, "repas", devant, False, (mil * e, SOL * e))
    e2 = e * c["fond"]
    o = ((L - BASSIN) * e2, 1715 * e2)
    P["repas"]["debout"] = [ecrire(dossier, f"voisine-{g}", geste("voisine", g, L, Hd, e2), True, o) for g in ("debout", "debout_parle")]
    P["repas"]["gens"]["voisine"] = dict(mines=mines(dossier, "voisine", "debout", "voisine-r", e2, L, Hd, True, o), tetes=[0, 0], ref=[0, 0])

    shutil.copy(GENS / f"fond-couloir-{nom}.webp", dossier / "fond.webp")
    shutil.copy(GENS / "fond-panneau-large.webp", dossier / "panneau.webp")
    return P


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for i, n in enumerate(("pencher", "respirer", "sourire", "sourcils")):
        shutil.copy(ICI.parent.parent / "public" / "img" / f"geste-{n}.webp", OUT / f"fin-{i}.webp")
    json.dump({n: plans(n, F) for n, F in FORMATS.items()}, open(OUT / "plans.json", "w"))
    print("ok", {n: len(list((OUT / n).glob("*.webp"))) for n in FORMATS})
