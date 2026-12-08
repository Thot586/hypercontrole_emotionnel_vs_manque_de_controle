"""Rend un dessin au feutre thématisable pour un site.

Entrée : un SVG produit par Doodle.svg() (encre #141818, aplats pastel).
Sortie : un SVG léger dont l'encre vaut var(--d-ink) et chaque aplat var(--p-nom),
tracés simplifiés, viewBox recadré, aria-hidden. Il passe ainsi en thème sombre par les jetons.

Usage :
  python3 svg_theme.py dessin.svg [autre.svg …] --sortie src/art
  python3 svg_theme.py svg/ --sortie src/art          # tout un dossier
Dans le code : <Doodle id="ico-loupe" /> qui insère le SVG, ou import ?raw avec Vite.
"""
import argparse
import pathlib
import re

import numpy as np

from doodle import INK, PASTEL

COULEURS = {INK.lower(): "var(--d-ink)", **{v.lower(): f"var(--p-{k})" for k, v in PASTEL.items()}}


def rdp(pts, eps):
    """Simplification de Ramer-Douglas-Peucker."""
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    ab = b - a
    L = np.hypot(*ab)
    dist = np.hypot(*(pts - a).T) if L < 1e-9 else np.abs(ab[0] * (pts[:, 1] - a[1]) - ab[1] * (pts[:, 0] - a[0])) / L
    i = int(np.argmax(dist))
    if dist[i] > eps:
        return np.vstack([rdp(pts[: i + 1], eps)[:-1], rdp(pts[i:], eps)])
    return np.vstack([a, b])


def convertir(svg_text, eps=0.12, marge=3):
    paths = re.findall(r'<path d="([^"]+)" fill="([^"]+)"[^>]*/>', svg_text)
    out, tous = [], []
    for d, fill in paths:
        pts = np.array([[float(x), float(y)] for x, y in re.findall(r"(-?[\d.]+),(-?[\d.]+)", d)])
        sp = rdp(np.vstack([pts, pts[:1]]), eps)[:-1] if len(pts) > 4 else pts
        tous.append(sp)
        dd = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in sp) + "Z"
        dd = re.sub(r"\.0(?=[ LZ])", "", dd)
        out.append((dd, COULEURS.get(fill.lower(), fill)))
    P = np.vstack(tous)
    x0, y0 = P.min(0) - marge
    x1, y1 = P.max(0) + marge
    vb = f"{x0:.0f} {y0:.0f} {x1 - x0:.0f} {y1 - y0:.0f}"
    corps = "".join(f'<path d="{d}" fill="{f}"/>' for d, f in out)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" aria-hidden="true" focusable="false">{corps}</svg>'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrees", nargs="+")
    ap.add_argument("--sortie", required=True)
    ap.add_argument("--eps", type=float, default=0.12, help="tolérance de simplification, en unités du dessin")
    a = ap.parse_args()
    dest = pathlib.Path(a.sortie)
    dest.mkdir(parents=True, exist_ok=True)
    fichiers = []
    for e in a.entrees:
        p = pathlib.Path(e)
        fichiers += sorted(p.glob("*.svg")) if p.is_dir() else [p]
    total = 0
    for f in fichiers:
        s = convertir(f.read_text(), a.eps)
        nom = f.stem.replace("_", "-")
        (dest / f"{nom}.svg").write_text(s)
        total += len(s)
    print(f"{len(fichiers)} dessin(s), {total // 1024} Ko dans {dest}/")


if __name__ == "__main__":
    main()
