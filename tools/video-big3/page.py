"""Page animée de la vidéo « Big 3 + 1 : détendre le corps », pilotée image par image.

window.render(t) dessine l'image au temps t (secondes), sans horloge : la capture
appelle render(t) pour chaque image, une fois la promesse window.PRET tenue. La scène, peinte
à la gouache, est un canevas ; les textes sont de vrais textes, par-dessus. Le scénario est dans SCENARIO.md ; les textes,
les durées et les sous-titres sont dans SCENES ci-dessous.
`?portrait` donne la version téléphone, recomposée en hauteur.
"""
import json
import shutil
from pathlib import Path

HERE = Path(__file__).parent
OUTDIR = HERE / "out"
OUTDIR.mkdir(exist_ok=True)
ROOT = HERE.parent.parent
FONTS = ROOT / "node_modules" / "@fontsource-variable"
for f in ["atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2",
          "atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2",
          "bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
          "bricolage-grotesque/files/bricolage-grotesque-latin-ext-wght-normal.woff2"]:
    shutil.copy(FONTS / f, OUTDIR)

PLANS = json.loads((OUTDIR / "plans.json").read_text())      # les images et leur place, écrites par assets.py

# Scénario : durée, plan, étape, carton du geste, sous-titres (temps dans la scène, texte).
# Dans un sous-titre, | marque la coupure de ligne de la version téléphone.
# pauses : (temps dans la scène, secondes ajoutées). L'action s'arrête là le temps de lire ; les yeux clignent encore.
# Règle : chaque phrase reste 1 seconde, plus le temps de la lire à 130 mots par minute. C'est le plafond des sous-titres
# éducatifs du premier niveau (DCMP, Captioning Key, https://dcmp.org/learn/captioningkey/601).
SCENES = [
    {"id": "affiche", "dur": 4.5, "pauses": [(2.5, 2.0)], "shot": "couloir", "chip": None, "beats": []},
    {"id": "avant", "dur": 13.5, "pauses": [(2.5, 2.0), (6.8, 1.5), (9.35, 5.0)], "shot": "couloir", "chip": 0, "beats": [
        (0.5, "Midi.|Mme R. va déjeuner en groupe."),
        (3.7, "Son corps se crispe :|dos raide, visage fermé."),
        (7.2, "Le soignant propose de faire les gestes avec elle."),
    ]},
    {"id": "geste1", "dur": 10.5, "pauses": [(1.2, 1.0), (5.5, 1.9), (8.5, 1.0)], "shot": "couloir", "chip": 1, "card": ("Geste 1", "Se pencher en arrière"), "beats": [
        (2.6, "Le soignant se penche, Mme R. fait comme lui."),
        (5.8, "Le dos contre le dossier, le corps sort de l’alerte."),
    ]},
    {"id": "geste2", "dur": 13.5, "pauses": [(1.2, 1.0), (2.8, 1.5), (12.95, 1.4)], "shot": "bustes", "chip": 2, "card": ("Geste 2", "Respirer lentement"), "beats": [
        (2.5, "Inspirer lentement par le nez."),
        (5.5, "Souffler, encore plus lentement."),
        (10.5, "Le cœur ralentit,|les épaules descendent."),
    ]},
    {"id": "geste3", "dur": 10.0, "pauses": [(1.2, 1.0), (5.5, 1.4), (8.0, 0.8)], "shot": "visages", "chip": 3, "card": ("Geste 3", "Sourire, bouche fermée"), "beats": [
        (2.5, "Un petit sourire, les lèvres fermées."),
        (5.8, "Le visage se détend, et l’autre le voit."),
    ]},
    {"id": "geste4", "dur": 10.0, "pauses": [(1.2, 1.0), (2.58, 2.2), (6.4, 1.4)], "shot": "visages", "chip": 4, "card": ("Geste + 1", "Lever les sourcils"), "beats": [
        (2.25, "Les sourcils montent un court instant."),
        (5.8, "Ce geste dit bonjour, sans un mot."),
    ]},
    {"id": "apres", "dur": 11.5, "pauses": [(2.5, 1.0), (6.3, 1.2), (10.0, 1.5)], "shot": "repas", "chip": 5, "beats": [
        (0.5, "Mme R. rejoint le groupe,|plus détendue."),
        (4.2, "Les autres lui répondent plus facilement."),
        (8.0, "Les 4 gestes ont pris moins d’une minute."),
    ]},
    {"id": "fin", "dur": 9.0, "pauses": [(3.5, 4.0)], "shot": "recap", "chip": None, "beats": [
        (0.8, "Avant un moment difficile, 4 gestes faits ensemble."),
        (4.6, "Ensuite,|Mme R. peut les faire seule."),
    ]},
]
CHIPS = [("Avant", "Avant"), ("1", "1 Se pencher"), ("2", "2 Respirer"), ("3", "3 Sourire"), ("+1", "+1 Sourcils"), ("Après", "Après")]


recap = '<div class="recap" id="recap"><h2 id="recap-h">Un corps détendu rend le contact plus facile.</h2><div class="tiles">' + "".join(
    f'<figure class="tile" id="tile-{i}"><div class="art"><img src="fin-{i}.webp" alt=""></div><figcaption><span class="n">{n}</span>{lab}</figcaption></figure>'
    for i, (n, lab) in enumerate((("1", "Se pencher en arrière"), ("2", "Respirer lentement"), ("3", "Sourire bouche fermée"), ("+1", "Lever les sourcils")))
) + "</div></div>"

html = r"""<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<style>
@font-face { font-family: 'Atk'; src: url('atkinson-hyperlegible-next-latin-wght-normal.woff2') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Atk'; src: url('atkinson-hyperlegible-next-latin-ext-wght-normal.woff2') format('woff2'); font-weight: 200 800; unicode-range: U+0100-024F, U+1E00-1EFF, U+2020; }
@font-face { font-family: 'Bri'; src: url('bricolage-grotesque-latin-wght-normal.woff2') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Bri'; src: url('bricolage-grotesque-latin-ext-wght-normal.woff2') format('woff2'); font-weight: 200 800; unicode-range: U+0100-024F, U+1E00-1EFF; }
:root { --ink: #15202b; --ink-2: #3f4c59; --navy: #1a427f; --navy-t: #e4edf9; --ok: #26734f; --ok-t: #e1f1e8; --paper: #f6f4ef; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1920px; height: 1080px; overflow: hidden; background: var(--paper); color: var(--ink); font-family: 'Atk', Arial, sans-serif; }
.frame { position: relative; width: 100%; height: 100%; overflow: hidden; }
/* scène peinte, plein cadre */
.stage { position: absolute; left: 0; top: 0; }
/* barre du haut : nom de l'exercice et étapes */
.top { position: absolute; left: 80px; right: 80px; top: 30px; height: 64px; display: flex; align-items: center; gap: 24px; }
.mark { font: 780 38px 'Bri', Arial, sans-serif; letter-spacing: -0.01em; }
.mark small { font: 500 28px 'Atk', Arial, sans-serif; color: var(--ink-2); margin-left: 14px; }
.chips { margin-left: auto; display: flex; gap: 10px; }
.chip { height: 56px; min-width: 56px; padding: 0 18px; border-radius: 28px; display: flex; align-items: center; justify-content: center; gap: 8px;
        background: #ffffff; border: 2px solid rgb(21 32 43 / 0.12); font: 700 28px 'Bri', Arial, sans-serif; color: #6a7683; }
.chip .ck { display: none; width: 26px; height: 26px; border-radius: 50%; background: var(--ok); place-items: center; }
.chip .ck svg { width: 16px; height: 16px; }
.chip.done { color: var(--ok); background: var(--ok-t); border-color: rgb(38 115 79 / 0.3); }
.chip.done .ck { display: grid; }
.chip.cur { color: #fff; background: var(--navy); border-color: var(--navy); }
/* carton du geste */
.card { position: absolute; left: 50%; top: 690px; transform: translateX(-50%); padding: 34px 64px 42px; border-radius: 40px; background: #ffffff;
        box-shadow: 0 2px 6px rgb(21 32 43 / 0.08), 0 30px 70px rgb(21 32 43 / 0.16); text-align: center; white-space: nowrap; }
.card .k { display: inline-flex; height: 58px; align-items: center; padding: 0 26px; border-radius: 29px; background: var(--navy-t); color: var(--navy);
           font: 750 34px 'Bri', Arial, sans-serif; }
.card .t { margin-top: 14px; font: 790 92px/1.04 'Bri', Arial, sans-serif; letter-spacing: -0.015em; }
/* sous-titre */
.cap { position: absolute; left: 50%; bottom: 44px; transform: translateX(-50%); max-width: 1640px; padding: 20px 40px; border-radius: 26px;
       background: #ffffff; box-shadow: 0 2px 4px rgb(21 32 43 / 0.06), 0 14px 34px rgb(21 32 43 / 0.1); font: 560 52px/1.2 'Atk', Arial, sans-serif;
       text-align: center; white-space: nowrap; }
/* affiche */
.poster { position: absolute; left: 620px; top: 122px; width: 1240px; }
.poster .row { display: flex; align-items: center; gap: 30px; }
.poster .pas { display: inline-flex; height: 58px; align-items: center; padding: 0 26px; border-radius: 29px; background: var(--ok); color: #fff;
               font: 750 32px 'Bri', Arial, sans-serif; }
.poster h1 { font: 800 112px/1 'Bri', Arial, sans-serif; letter-spacing: -0.02em; }
.poster p { margin-top: 10px; font: 560 44px/1.2 'Atk', Arial, sans-serif; color: var(--ink-2); white-space: nowrap; }
.src { position: absolute; left: 80px; bottom: 16px; font: 500 24px 'Atk', Arial, sans-serif; color: var(--ink-2); }
/* récapitulatif */
.recap { position: absolute; left: 80px; right: 80px; top: 120px; bottom: 170px; }
.recap h2 { font: 800 76px/1.08 'Bri', Arial, sans-serif; letter-spacing: -0.015em; text-align: center; }
.tiles { margin-top: 40px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
.tile { background: #ffffff; border-radius: 34px; padding: 26px 24px 30px; box-shadow: 0 2px 4px rgb(21 32 43 / 0.06), 0 16px 36px rgb(21 32 43 / 0.08); }
.tile .art { height: 372px; }
.tile .art img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; border-radius: 20px; }
.tile figcaption { margin-top: 14px; display: flex; align-items: center; gap: 14px; font: 650 36px/1.15 'Atk', Arial, sans-serif; }
.tile .n { flex: none; width: 64px; height: 54px; border-radius: 27px; display: grid; place-items: center; background: var(--ok); color: #fff;
           font: 760 30px 'Bri', Arial, sans-serif; }

/* Version téléphone : la scène en haut, le texte dessous, plus grand. */
body.portrait { width: 1080px; height: 1180px; }
.portrait .top { left: 40px; right: 40px; top: 28px; height: auto; flex-wrap: wrap; gap: 14px; }
.portrait .chips { margin-left: 0; width: 100%; }
.portrait .chip { height: 58px; font-size: 30px; }
.portrait .card { top: 540px; padding: 26px 44px 34px; border-radius: 34px; }
.portrait .card .t { font-size: 76px; white-space: normal; }
.portrait .cap { left: 40px; right: 40px; bottom: auto; top: 830px; transform: none; max-width: none; white-space: pre-line; text-wrap: balance; font-size: 58px; padding: 24px 32px; }
.portrait[data-scene='fin'] .cap { top: 936px; padding-block: 18px; }
.portrait .poster { left: 50px; right: 50px; top: 820px; width: auto; }
.portrait .poster h1 { font-size: 120px; }
.portrait .poster p { white-space: normal; }
.portrait .poster p { font-size: 56px; }
.portrait .src { left: 40px; bottom: 18px; font-size: 24px; }
.portrait .recap { left: 40px; right: 40px; top: 168px; bottom: auto; }
.portrait .recap h2 { font-size: 60px; }
.portrait .tiles { grid-template-columns: repeat(2, 1fr); gap: 20px; margin-top: 24px; }
.portrait .tile { padding: 16px; border-radius: 28px; display: flex; align-items: center; gap: 16px; }
.portrait .tile .art { flex: none; width: 236px; height: 236px; }
.portrait .tile figcaption { font-size: 34px; margin-top: 0; flex-direction: column; align-items: flex-start; }
</style></head>
<body><div class="frame">
  <canvas class="stage" id="scene"></canvas>
  <div class="top"><div class="mark">Big 3 + 1<small>Détendre le corps</small></div><div class="chips" id="chips"></div></div>
  __RECAP__
  <div class="poster" id="poster"><div class="row"><h1>Big 3 + 1</h1><span class="pas">Pas à pas</span></div><p>Détendre le corps avant un moment difficile, en 4 gestes.</p></div>
  <div class="card" id="card"><span class="k" id="card-k"></span><div class="t" id="card-t"></div></div>
  <div class="cap" id="cap"></div>
  <div class="src" id="src">D’après T. R. Lynch, 2018, thérapie RO-DBT. Mme R. est un cas fictif.</div>
</div>
<script>
__SCRIPT__
</script></body></html>"""

html = html.replace("__RECAP__", recap).replace("__SCRIPT__", (HERE / "scene.js").read_text())
html = (html.replace("__SCENES__", json.dumps(SCENES, ensure_ascii=False)).replace("__CHIPS__", json.dumps(CHIPS, ensure_ascii=False))
        .replace("__PLANS__", json.dumps(PLANS)))
(OUTDIR / "stage.html").write_text(html)
t = 0.0
for s in SCENES:                                             # le début de chaque scène : les repères de src/content/comment.ts
    print(f"{t:6.1f} s  {s['id']}")
    t += s["dur"] + sum(n for _, n in s["pauses"])
print(f"{t:6.1f} s  en tout")
