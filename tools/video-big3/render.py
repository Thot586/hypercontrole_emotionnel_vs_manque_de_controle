"""Filme la page image par image (30 images/s), un fichier MP4 par scène, puis les joint."""
import os, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).parent
PUBLIC = HERE.parent.parent / "public" / "video"
CHROME = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
from playwright.sync_api import sync_playwright

FPS = 30
PORTRAIT = "portrait" in sys.argv
OUT = str(HERE / "out" / ("render-portrait" if PORTRAIT else "render"))
VW, VH = (1080, 1180) if PORTRAIT else (1920, 1080)
URL = (HERE / "out" / "stage.html").as_uri() + ("?portrait" if PORTRAIT else "")
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME)
    page = b.new_page(viewport={"width": VW, "height": VH})
    page.goto(URL)
    page.evaluate("window.PRET")                     # toutes les images peintes sont chargées
    scenes = page.evaluate("window.SCENES")
    parts = []
    # --only 0,3 : ne refilme que ces scènes, les autres fichiers de scène sont gardés.
    only = None
    if "--only" in sys.argv:
        only = {int(x) for x in sys.argv[sys.argv.index("--only") + 1].split(",")}
    for k, s in enumerate(scenes):
        if only is not None and k not in only and os.path.exists(f"{OUT}/scene_{k:02d}.mp4"):
            parts.append(f"{OUT}/scene_{k:02d}.mp4")
            continue
        fdir = f"/tmp/big3_frames_{k}"
        shutil.rmtree(fdir, ignore_errors=True); os.makedirs(fdir)
        n = round(s["dur"] * FPS)
        f0 = round(s["t0"] * FPS)
        for i in range(n):
            page.evaluate(f"render({(f0 + i) / FPS})")
            page.screenshot(path=f"{fdir}/{i:05d}.jpg", type="jpeg", quality=92)
        tmp = f"{OUT}/scene_{k:02d}.tmp.mp4"
        final = f"{OUT}/scene_{k:02d}.mp4"
        r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", f"{fdir}/%05d.jpg",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp])
        if r.returncode == 0:
            os.replace(tmp, final); parts.append(final)
        shutil.rmtree(fdir, ignore_errors=True)
        print(s["id"], n, "images", flush=True)
    # affiche : l'image de la scène d'ouverture
    page.evaluate("render(2.5)")
    page.screenshot(path=f"{OUT}/affiche.jpg", type="jpeg", quality=88)
    b.close()
with open(f"{OUT}/list.txt", "w") as fh:
    fh.write("".join(f"file '{os.path.basename(x)}'\n" for x in parts))
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{OUT}/list.txt", "-c", "copy",
                "-movflags", "+faststart", f"{OUT}/big3.tmp.mp4"], check=True)
os.replace(f"{OUT}/big3.tmp.mp4", f"{OUT}/big3.mp4")
name = "big3-portrait" if PORTRAIT else "big3"
PUBLIC.mkdir(parents=True, exist_ok=True)
shutil.copy(f"{OUT}/big3.mp4", PUBLIC / f"{name}.mp4")
w = 720 if PORTRAIT else 1280
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{OUT}/affiche.jpg", "-vf", f"scale={w}:-1", "-q:v", "4",
                str(PUBLIC / f"{name}-affiche.jpg")], check=True)
print("fini", os.path.getsize(f"{OUT}/big3.mp4") // 1024, "Ko, copié dans public/video")
