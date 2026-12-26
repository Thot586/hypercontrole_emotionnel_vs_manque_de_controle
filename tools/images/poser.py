"""Pose les images peintes dans public/img/, en WebP, et écrit leurs tailles dans src/content/images.ts.

    python tools/images/poser.py chemin/vers/rendus/*.png
    python tools/images/poser.py tools/images/pieces/*.webp

Le nom du fichier source dit où il va (voir NOMS). Un autre nom est ignoré.
Les images absentes gardent leur ancienne version, ou ne s'affichent pas sur le site.
Prérequis : Pillow.
"""

import argparse
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter

RACINE = Path(__file__).resolve().parents[2]
SORTIE = RACINE / "public" / "img"
TAILLES = RACINE / "src" / "content" / "images.ts"
LARGEUR_MAX = 960
QUALITE = 86
POIDS_MAX = 150_000
# Pièces 3D détourées : affichées à 192 px au plus.
LARGEUR_PIECE = 600
POIDS_MAX_PIECE = 100_000

# Portraits ronds, tête et épaules, découpés dans les 2 moitiés de la scène d'accueil (900 x 1200).
# Centre x, centre y et côté du carré, en fraction de la largeur de la source.
PORTRAIT_MME_R = (432 / 900, 440 / 900, 270 / 900)
PORTRAIT_M_K = (476 / 900, 270 / 900, 290 / 900)

# nom de la source -> [(fichier posé, découpe)]
NOMS = {
    "d1-gauche": [("attente-mme-r", None), ("portrait-mme-r", PORTRAIT_MME_R)],
    "d1-droite": [("attente-m-k", None), ("portrait-m-k", PORTRAIT_M_K)],
    "d2": [("attente-souple", None)],
    "e1": [("etat-lien", None)],
    "e2": [("etat-menacee", None)],
    "e3": [("etat-seule", None)],
    "e4": [("etat-desespoir", None)],
    "geste-1": [("geste-pencher", None)],
    "geste-2": [("geste-respirer", None)],
    "geste-3": [("geste-sourire", None)],
    "geste-4": [("geste-sourcils", None)],
    "d3": [("defi-bonjour", None)],
}
# Pièces 3D : détourées, leur ombre est fondue avant le bord du fichier.
PIECES = {f"{p}-detoure": f"piece-{p}" for p in ("microscope", "carnet", "tablee")}
NOMS.update({source: [(cible, None)] for source, cible in PIECES.items()})
AUTRES_NOMS = {"g1": "geste-1", "g2": "geste-2", "g3": "geste-3", "g4": "geste-4", "defi": "d3"}


def decouper(image, decoupe):
    cx, cy, cote = (round(v * image.width) for v in decoupe)
    x, y = cx - cote // 2, cy - cote // 2
    return image.crop((x, y, x + cote, y + cote))


def fondre_ombre(image):
    """Efface peu à peu l'ombre en allant vers le bord, en cercle. L'objet, opaque, ne change pas."""
    alpha = image.getchannel("A")
    n = 200
    fondu = Image.new("L", (n, n))
    valeurs = []
    for y in range(n):
        for x in range(n):
            r = ((2 * (x + 0.5) / n - 1) ** 2 + (2 * (y + 0.5) / n - 1) ** 2) ** 0.5
            t = min(max((1 - r) / 0.35, 0), 1)
            valeurs.append(round(255 * t * t * (3 - 2 * t)))
    fondu.putdata(valeurs)
    ombre = ImageChops.multiply(alpha, fondu.resize(alpha.size, Image.BICUBIC))
    # L'objet et son contour adouci, élargi de quelques pixels, gardent leur transparence d'origine.
    objet = alpha.point(lambda a: 255 if a >= 200 else 0).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(2))
    image.putalpha(Image.composite(alpha, ombre, objet))
    return image


def poser(source, nom, decoupe):
    piece = nom in PIECES.values()
    largeur_max, poids_max = (LARGEUR_PIECE, POIDS_MAX_PIECE) if piece else (LARGEUR_MAX, POIDS_MAX)
    with Image.open(source) as original:
        image = fondre_ombre(original.convert("RGBA")) if piece else original.convert("RGB")
    if decoupe:
        image = decouper(image, decoupe)
    if image.width > largeur_max:
        image = image.resize((largeur_max, round(image.height * largeur_max / image.width)), Image.LANCZOS)
    cible = SORTIE / f"{nom}.webp"
    # La qualité ne baisse que si le fichier dépasse le poids permis.
    for qualite in range(QUALITE, 58, -4):
        image.save(cible, "WEBP", quality=qualite, method=6)
        if cible.stat().st_size < poids_max:
            break
    else:
        sys.exit(f"{cible.name} dépasse {poids_max} octets, même à la qualité {qualite}.")
    print(f"{cible.relative_to(RACINE)} : {image.width} x {image.height}, {cible.stat().st_size} octets, qualité {qualite}")


def ecrire_tailles():
    lignes = []
    for fichier in sorted(SORTIE.glob("*.webp")):
        with Image.open(fichier) as image:
            lignes.append(f"  './img/{fichier.name}': [{image.width}, {image.height}],")
    TAILLES.write_text(
        "// Fichier écrit par tools/images/poser.py : les images présentes dans public/img/ et leur taille.\n"
        "// Une image absente de cette liste ne s'affiche pas.\n"
        "export const tailles: Record<string, [number, number]> = {\n" + "\n".join(lignes) + "\n};\n",
        encoding="utf-8",
    )


def main():
    analyse = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    analyse.add_argument("sources", nargs="+", type=Path, help="les images peintes (PNG) ou les pièces détourées (WebP)")
    sources = analyse.parse_args().sources
    absentes = [str(s) for s in sources if not s.is_file()]
    if absentes:
        sys.exit(f"Fichier introuvable : {', '.join(absentes)}")
    SORTIE.mkdir(parents=True, exist_ok=True)
    for source in sources:
        cle = AUTRES_NOMS.get(source.stem, source.stem)
        if cle not in NOMS:
            print(f"ignoré : {source.name}")
            continue
        for nom, decoupe in NOMS[cle]:
            poser(source, nom, decoupe)
    ecrire_tailles()
    manquent = [f"{cle} ({nom}.webp)" for cle, poses in NOMS.items() for nom, _ in poses if not (SORTIE / f"{nom}.webp").exists()]
    print("Images qui manquent : " + (", ".join(manquent) if manquent else "aucune"))


if __name__ == "__main__":
    main()
