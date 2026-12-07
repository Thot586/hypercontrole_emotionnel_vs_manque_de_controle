"""Page animée de la vidéo « Big 3 + 1 : détendre le corps », pilotée image par image.

window.render(t) dessine l'image au temps t (secondes), sans horloge : la capture
appelle render(t) pour chaque image. Le scénario est dans SCENARIO.md ; les textes,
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

data = json.load(open(OUTDIR / "layers.json"))
L = data["layers"]
P = data["pivots"]
W, H = data["W"], data["H"]

# Scénario : durée, plan, étape, carton du geste, sous-titres (temps dans la scène, texte).
# Dans un sous-titre, | marque la coupure de ligne de la version téléphone.
SCENES = [
    {"id": "affiche", "dur": 4.5, "shot": "couloir", "chip": None, "beats": []},
    {"id": "avant", "dur": 13.5, "shot": "couloir", "chip": 0, "beats": [
        (0.5, "Midi.|Mme R. va déjeuner en groupe."),
        (3.7, "Son corps se crispe :|dos raide, visage fermé."),
        (7.2, "Le soignant propose de faire les gestes avec elle."),
    ]},
    {"id": "geste1", "dur": 10.5, "shot": "couloir", "chip": 1, "card": ("Geste 1", "Se pencher en arrière"), "beats": [
        (2.6, "Le soignant se penche, Mme R. fait comme lui."),
        (5.8, "Le dos contre le dossier, le corps sort de l’alerte."),
    ]},
    {"id": "geste2", "dur": 13.5, "shot": "bustes", "chip": 2, "card": ("Geste 2", "Respirer lentement"), "beats": [
        (2.5, "Inspirer lentement par le nez."),
        (5.5, "Souffler, encore plus lentement."),
        (10.5, "Le cœur ralentit,|les épaules descendent."),
    ]},
    {"id": "geste3", "dur": 10.0, "shot": "visages", "chip": 3, "card": ("Geste 3", "Sourire, bouche fermée"), "beats": [
        (2.5, "Un petit sourire, les lèvres fermées."),
        (5.8, "Le visage se détend, et l’autre le voit."),
    ]},
    {"id": "geste4", "dur": 10.0, "shot": "visages", "chip": 4, "card": ("Geste + 1", "Lever les sourcils"), "beats": [
        (2.5, "Les sourcils montent un court instant."),
        (5.8, "Ce geste dit bonjour, sans un mot."),
    ]},
    {"id": "apres", "dur": 11.5, "shot": "repas", "chip": 5, "beats": [
        (0.5, "Mme R. rejoint le groupe,|plus détendue."),
        (4.2, "Les autres lui répondent plus facilement."),
        (8.0, "Les 4 gestes ont pris moins d’une minute."),
    ]},
    {"id": "fin", "dur": 9.0, "shot": "recap", "chip": None, "beats": [
        (0.8, "Avant un moment difficile, 4 gestes faits ensemble."),
        (4.6, "Ensuite,|Mme R. peut les faire seule."),
    ]},
]
CHIPS = [("Avant", "Avant"), ("1", "1 Se pencher"), ("2", "2 Respirer"), ("3", "3 Sourire"), ("+1", "+1 Sourcils"), ("Après", "Après")]


def lay(scene, *names):
    return "".join(f'<g id="{scene}-{n}">{L[scene][n]}</g>' for n in names)


def person_side(scene, who):
    return f'''<g id="{scene}-{who}-body">
      {lay(scene, f"{who}_legs")}
      <g id="{scene}-{who}-torso">
        {lay(scene, f"{who}_upper", f"{who}_eye")}
        <g id="{scene}-{who}-browg">{L[scene][f"{who}_brow"]}</g>
        {lay(scene, f"{who}_mouth_flat", f"{who}_mouth_smile")}
      </g>
    </g>'''


ART = ROOT / "src" / "art"
recap_art = {k: (ART / f"ill-b3{k}.svg").read_text() for k in (1, 2, 3, 4)}

svg = f'''<svg class="stage" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">
  <g id="shot-couloir">
    {lay("couloir", "decor")}
    <text x="230" y="124" class="sign">Salle à manger</text>
    {lay("couloir", "chatter", "mme_chair", "inf_chair")}
    {person_side("couloir", "mme")}
    {person_side("couloir", "inf")}
    {lay("couloir", "zz0", "zz1", "zz2")}
    <g id="couloir-bi">{L["couloir"]["bulle_inf"]}<text x="1135" y="143" class="say">4 gestes ensemble,</text><text x="1135" y="186" class="say">avant d’y aller ?</text></g>
    <g id="couloir-bm">{L["couloir"]["bulle_mme"]}<text x="595" y="196" class="say">D’accord.</text></g>
  </g>
  <g id="shot-bustes">
    <g id="bustes-mme-bodyg">{L["bustes"]["mme_body"]}</g>
    <g id="bustes-mme-upg">{L["bustes"]["mme_up"]}</g>
    <g id="bustes-inf-bodyg">{L["bustes"]["inf_body"]}</g>
    <g id="bustes-inf-upg">{L["bustes"]["inf_up"]}</g>
    {lay("bustes", "mme_air", "inf_air", "zz1", "zz2")}
    <g id="pacer"><circle id="pacer-c" cx="800" cy="300" r="70" fill="#e4edf9" stroke="#1a427f" stroke-width="5"/>
      <text id="pacer-t" x="800" y="312" class="pacer">Inspirer</text></g>
  </g>
  <g id="shot-visages">
    {lay("visages", "mme_head", "mme_eyes")}<g id="visages-mme-browg">{L["visages"]["mme_brows"]}</g>{lay("visages", "mme_marks")}
    <path id="visages-mme-mouth" class="mouth"/>
    {lay("visages", "inf_head", "inf_eyes")}<g id="visages-inf-browg">{L["visages"]["inf_brows"]}</g>{lay("visages", "inf_marks")}
    <path id="visages-inf-mouth" class="mouth"/>
    {lay("visages", "zz2")}
  </g>
  <g id="shot-repas">
    {lay("repas", "face", "mme_chair", "voisin_chair")}
    {person_side("repas", "mme")}
    {person_side("repas", "voisin")}
    {lay("repas", "table", "chatter")}
    <g id="repas-bulle">{L["repas"]["bulle"]}<text x="1000" y="156" class="say">Bonjour !</text></g>
  </g>
</svg>'''

recap = '<div class="recap" id="recap"><h2 id="recap-h">Un corps détendu rend le contact plus facile.</h2><div class="tiles">' + "".join(
    f'<figure class="tile" id="tile-{i}"><div class="art">{recap_art[i + 1]}</div><figcaption><span class="n">{n}</span>{lab}</figcaption></figure>'
    for i, (n, lab) in enumerate((("1", "Se pencher en arrière"), ("2", "Respirer lentement"), ("3", "Sourire bouche fermée"), ("+1", "Lever les sourcils")))
) + "</div></div>"

html = r"""<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<style>
@font-face { font-family: 'Atk'; src: url('atkinson-hyperlegible-next-latin-wght-normal.woff2') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Atk'; src: url('atkinson-hyperlegible-next-latin-ext-wght-normal.woff2') format('woff2'); font-weight: 200 800; unicode-range: U+0100-024F, U+1E00-1EFF, U+2020; }
@font-face { font-family: 'Bri'; src: url('bricolage-grotesque-latin-wght-normal.woff2') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Bri'; src: url('bricolage-grotesque-latin-ext-wght-normal.woff2') format('woff2'); font-weight: 200 800; unicode-range: U+0100-024F, U+1E00-1EFF; }
:root { --d-ink: #141818; --p-ciel: #b6d3f0; --p-gris: #c8d9eb; --p-sauge: #c1decb; --p-menthe: #c8e6e2; --p-peche: #f6d2c2;
        --ink: #15202b; --ink-2: #3f4c59; --navy: #1a427f; --navy-t: #e4edf9; --ok: #26734f; --ok-t: #e1f1e8; --paper: #f6f4ef; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1920px; height: 1080px; overflow: hidden; background: var(--paper); color: var(--ink); font-family: 'Atk', Arial, sans-serif; }
.frame { position: relative; width: 100%; height: 100%; overflow: hidden; }
/* scène dessinée, plein cadre */
.stage { position: absolute; left: 80px; top: 104px; width: 1760px; height: 836px; }
.sign { font: 700 24px 'Bri', Arial, sans-serif; fill: var(--ink); text-anchor: middle; }
.say { font: 650 38px 'Bri', Arial, sans-serif; fill: var(--ink); text-anchor: middle; }
.pacer { font: 700 30px 'Bri', Arial, sans-serif; fill: var(--navy); text-anchor: middle; }
.mouth { fill: none; stroke: #141818; stroke-linecap: round; }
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
.poster { position: absolute; left: 560px; top: 132px; width: 1280px; }
.poster .row { display: flex; align-items: center; gap: 30px; }
.poster .pas { display: inline-flex; height: 58px; align-items: center; padding: 0 26px; border-radius: 29px; background: var(--ok); color: #fff;
               font: 750 32px 'Bri', Arial, sans-serif; }
.poster h1 { font: 800 124px/1 'Bri', Arial, sans-serif; letter-spacing: -0.02em; }
.poster p { margin-top: 14px; font: 560 48px/1.2 'Atk', Arial, sans-serif; color: var(--ink-2); white-space: nowrap; }
.src { position: absolute; left: 80px; bottom: 16px; font: 500 24px 'Atk', Arial, sans-serif; color: var(--ink-2); }
/* récapitulatif */
.recap { position: absolute; left: 80px; right: 80px; top: 120px; bottom: 170px; }
.recap h2 { font: 800 76px/1.08 'Bri', Arial, sans-serif; letter-spacing: -0.015em; text-align: center; }
.tiles { margin-top: 40px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
.tile { background: #ffffff; border-radius: 34px; padding: 26px 24px 30px; box-shadow: 0 2px 4px rgb(21 32 43 / 0.06), 0 16px 36px rgb(21 32 43 / 0.08); }
.tile .art { height: 300px; display: grid; place-items: center; }
.tile .art svg { height: 100%; width: auto; }
.tile figcaption { margin-top: 14px; display: flex; align-items: center; gap: 14px; font: 650 36px/1.15 'Atk', Arial, sans-serif; }
.tile .n { flex: none; width: 64px; height: 54px; border-radius: 27px; display: grid; place-items: center; background: var(--ok); color: #fff;
           font: 760 30px 'Bri', Arial, sans-serif; }

/* Version téléphone : la scène en haut, le texte dessous, plus grand. */
body.portrait { width: 1080px; height: 1180px; }
.portrait .top { left: 40px; right: 40px; top: 28px; height: auto; flex-wrap: wrap; gap: 14px; }
.portrait .chips { margin-left: 0; width: 100%; }
.portrait .chip { height: 58px; font-size: 30px; }
.portrait .stage { left: -96px; top: 150px; width: 1373px; height: 652px; }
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
.portrait .tile { padding: 18px 18px 22px; border-radius: 28px; }
.portrait .tile .art { height: 170px; }
.portrait .tile figcaption { font-size: 34px; margin-top: 10px; }
</style></head>
<body><div class="frame">
  __SVG__
  <div class="top"><div class="mark">Big 3 + 1<small>Détendre le corps</small></div><div class="chips" id="chips"></div></div>
  __RECAP__
  <div class="poster" id="poster"><div class="row"><h1>Big 3 + 1</h1><span class="pas">Pas à pas</span></div><p>Détendre le corps avant un moment difficile, en 4 gestes.</p></div>
  <div class="card" id="card"><span class="k" id="card-k"></span><div class="t" id="card-t"></div></div>
  <div class="cap" id="cap"></div>
  <div class="src" id="src">D’après T. R. Lynch, 2018, thérapie RO-DBT. Mme R. est un cas fictif.</div>
</div>
<script>
const SCENES = __SCENES__;
const CHIPS = __CHIPS__;
const P = __PIVOTS__;
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
if (location.search.includes('portrait')) document.body.classList.add('portrait');
let start = 0;
for (const s of SCENES) { s.t0 = start; start += s.dur; }
window.TOTAL = start;
window.SCENES = SCENES.map(s => ({ id: s.id, t0: s.t0, dur: s.dur }));

const $ = (id) => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const ramp = (t, a, b) => ease((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const fadeWin = (t, a, b, f = 0.35) => clamp((t - a) / f) * (1 - clamp((t - b) / f));
// Sourcils levés un court instant : monte vite, tient, redescend.
const flash = (t, a) => ramp(t, a, a + 0.25) * (1 - ramp(t, a + 0.7, a + 1.05));

$('chips').innerHTML = CHIPS.map((c, i) => `<div class="chip" id="chip-${i}"><span class="ck">${CHECK}</span><span id="chip-l-${i}">${c[0]}</span></div>`).join('');

function setT(id, tf, op) {
  const el = $(id); if (!el) return;
  if (tf !== undefined && tf !== null) el.setAttribute('transform', tf);
  if (op !== undefined) el.style.opacity = op;
}

// Personne assise de profil : se pencher en arrière (deg), sourire (0 à 1), sourcil levé (0 à 1).
function side(scene, who, { lean = 0, smile = 0, brow = 0, breath = 0, dx = 0, op = 1 }) {
  const pv = P[`${scene}_${who}`];
  const [hx, hy] = pv.hip;
  const f = pv.f;
  setT(`${scene}-${who}-body`, `translate(${dx} 0)`, op);
  setT(`${scene}-${who}-torso`, `rotate(${-f * lean} ${hx} ${hy}) translate(0 ${-breath * 5})`);
  setT(`${scene}-${who}_mouth_flat`, null, 1 - smile);
  setT(`${scene}-${who}_mouth_smile`, null, smile);
  setT(`${scene}-${who}-browg`, `translate(0 ${-brow * 9})`);
}

// Visage de face : bouche dessinée en courbe, du trait droit au petit sourire.
function faceFront(who, sm, br) {
  const pv = P[`visages_${who}`];
  const [mx, my] = pv.mouth; const R = pv.R;
  const half = lerp(0.19, 0.24, sm) * R, ends = my - lerp(0, 0.07, sm) * R, ctrl = my + lerp(0, 0.17, sm) * R;
  const m = $(`visages-${who}-mouth`);
  m.setAttribute('d', `M ${mx - half} ${ends} Q ${mx} ${ctrl} ${mx + half} ${ends}`);
  m.setAttribute('stroke-width', (pv.T * 0.95).toFixed(1));
  setT(`visages-${who}-browg`, `translate(0 ${-br * 0.13 * R})`);
  setT(`visages-${who}_marks`, null, clamp(br * 1.4 - 0.3));
}

let capText = null;
function render(t) {
  let i = SCENES.findIndex(s => t < s.t0 + s.dur);
  if (i < 0) i = SCENES.length - 1;
  const s = SCENES[i];
  const lt = t - s.t0;
  document.body.dataset.scene = s.id;
  const prev = i > 0 ? SCENES[i - 1] : null;

  // Plans : fondu enchaîné quand le plan change.
  const change = prev && prev.shot !== s.shot;
  const k = change ? ease(lt / 0.6) : 1;
  ['couloir', 'bustes', 'visages', 'repas'].forEach(sh => {
    let op = sh === s.shot ? k : (change && sh === prev.shot ? 1 - k : 0);
    $('shot-' + sh).style.opacity = op;
  });
  $('recap').style.opacity = s.shot === 'recap' ? k : 0;

  // Étapes en haut
  CHIPS.forEach((c, j) => {
    const cur = s.chip === j;
    const done = s.id === 'affiche' || s.id === 'fin' || (s.chip !== null && j < s.chip);
    $('chip-' + j).className = 'chip' + (cur ? ' cur' : done ? ' done' : '');
    $('chip-l-' + j).textContent = cur ? c[1] : c[0];
  });

  // Affiche (début) et source
  $('poster').style.opacity = s.id === 'affiche' ? 1 - clamp((lt - 4.0) / 0.5) : 0;
  $('src').style.opacity = s.id === 'affiche' || s.id === 'fin' ? 1 : 0;

  // Carton du geste
  if (s.card) {
    $('card-k').textContent = s.card[0]; $('card-t').textContent = s.card[1];
    const a = easeOut((lt - 0.15) / 0.4) * (1 - ease((lt - 2.0) / 0.35));
    $('card').style.opacity = a;
    $('card').style.transform = `translateX(-50%) translateY(${(1 - easeOut((lt - 0.15) / 0.4)) * 18}px) scale(${0.97 + 0.03 * easeOut((lt - 0.15) / 0.4)})`;
  } else { $('card').style.opacity = 0; }

  // Sous-titre : la phrase en cours, en fondu
  let beat = null, bStart = 0, bEnd = s.dur;
  s.beats.forEach((b, j) => { if (lt >= b[0]) { beat = b[1]; bStart = b[0]; bEnd = j + 1 < s.beats.length ? s.beats[j + 1][0] : s.dur; } });
  if (beat !== capText) { $('cap').textContent = (beat || '').replace(/\|/g, document.body.classList.contains('portrait') ? '\n' : ' ').replace(/Mme R\./g, 'Mme\u00a0R.').replace(/ (lui|elle)\./g, '\u00a0$1.'); capText = beat; }
  const capOp = beat ? easeOut((lt - bStart) / 0.3) * (1 - clamp((lt - (bEnd - 0.25)) / 0.25)) : 0;
  $('cap').style.opacity = capOp;

  // Couloir
  let mme = { lean: -5, smile: 0 }, inf = { lean: 0, smile: 0.6, op: 1, dx: 0 };
  let zz = [1, 1, 1], bi = 0, bm = 0, chatter = 1;
  const wob = Math.sin(t * 5.2);
  if (s.id === 'affiche') { mme = { lean: 15, smile: 1 }; inf = { lean: 15, smile: 1 }; zz = [0, 0, 0]; chatter = 0; }
  if (s.id === 'avant') {
    const inK = ease((lt - 5.6) / 1.0);
    inf = { lean: 0, smile: 0.6, op: inK, dx: (1 - inK) * 220 };
    bi = fadeWin(lt, 7.2, 13.2);
    bm = fadeWin(lt, 10.2, 13.2);
    mme.lean = -5 + 2.5 * Math.sin(Math.PI * clamp((lt - 10.4) / 0.9)); // petit hochement : oui
  }
  if (s.id === 'geste1') {
    inf.lean = lerp(0, 15, ramp(lt, 2.4, 3.6));
    mme.lean = lerp(-5, 15, ramp(lt, 3.0, 4.5));
    zz = [1 - ramp(lt, 4.7, 5.3), 1, 1];
  }
  side('couloir', 'mme', mme);
  side('couloir', 'inf', inf);
  ['zz0', 'zz1', 'zz2'].forEach((n, j) => setT('couloir-' + n, `translate(${wob * 1.5} ${Math.cos(t * 4.4 + j) * 1.5})`, zz[j]));
  setT('couloir-bi', `translate(0 ${(1 - easeOut((lt - 7.2) / 0.35)) * 10})`, bi);
  setT('couloir-bm', `translate(0 ${(1 - easeOut((lt - 10.2) / 0.35)) * 10})`, bm);
  setT('couloir-chatter', `translate(0 ${Math.sin(t * 3) * 3})`, chatter);

  // Bustes : respirer ensemble. Le soignant donne le rythme, Mme R. suit de 0,3 s.
  const breathAt = (u) => {
    if (s.id !== 'geste2') return { b: 0, ex: 0 };
    const c0 = 2.4, ins = 3.0, exh = 5.0, cyc = ins + exh;
    const x = u - c0;
    if (x < 0) return { b: 0, ex: 0 };
    const m = x % cyc;
    if (x >= cyc * 1.4) return { b: 0.35, ex: 0 };
    if (m < ins) return { b: ease(m / ins), ex: 0, phase: 'in', p: m / ins };
    const e = (m - ins) / exh;
    return { b: 1 - ease(e), ex: clamp(e * 3) * (1 - clamp((e - 0.75) / 0.25)), phase: 'out', p: e };
  };
  const bI = breathAt(lt), bM = breathAt(lt - 0.3);
  [['inf', bI], ['mme', bM]].forEach(([who, st]) => {
    const pv = P['bustes_' + who];
    const [bx, by] = pv.base;
    setT(`bustes-${who}-bodyg`, `translate(${bx} ${by}) scale(${1 + st.b * 0.045} ${1 + st.b * 0.05}) translate(${-bx} ${-by})`);
    setT(`bustes-${who}-upg`, `translate(0 ${-st.b * 13})`);
    setT(`bustes-${who}_air`, `translate(${pv.side * clamp(st.p || 0) * 40} 0)`, st.phase === 'out' ? st.ex : 0);
  });
  $('pacer-c').setAttribute('r', (70 + 55 * bI.b).toFixed(1));
  $('pacer-t').textContent = bI.phase === 'out' ? 'Souffler' : 'Inspirer';
  setT('pacer', null, s.id === 'geste2' ? clamp((lt - 2.0) / 0.4) : 0);
  setT('bustes-zz1', `translate(${wob * 1.5} 0)`, s.id === 'geste2' ? 1 - ramp(lt, 10.4, 11.0) : 1);
  setT('bustes-zz2', `translate(0 ${wob * 1.5})`, 1);

  // Visages : le soignant sourit, puis Mme R. ; sourcils levés à tour de rôle.
  let smI = 0.4, smM = 0, brI = 0, brM = 0, zzV = 1;
  if (s.id === 'geste3') { smI = lerp(0.4, 1, ramp(lt, 2.4, 3.2)); smM = ramp(lt, 3.5, 4.5); zzV = 1 - ramp(lt, 4.8, 5.4); }
  if (s.id === 'geste4') { smI = 1; smM = 1; zzV = 0; brI = Math.max(flash(lt, 2.6), flash(lt, 6.6)); brM = Math.max(flash(lt, 3.7), flash(lt, 7.6)); }
  faceFront('inf', smI, brI);
  faceFront('mme', smM, brM);
  setT('visages-zz2', `translate(${wob * 1.5} 0)`, zzV);

  // Repas
  let rM = { lean: 6, smile: 0.5, brow: 0 }, rV = { lean: 0, smile: 0 }, rb = 0;
  if (s.id === 'apres') {
    rb = fadeWin(lt, 3.6, 7.8);
    rM.smile = lerp(0.5, 1, ramp(lt, 4.6, 5.3));
    rM.brow = flash(lt, 4.9);
    rV.smile = ramp(lt, 5.6, 6.3);
    rM.breath = 0.5 + 0.5 * Math.sin(lt * 1.6);
  }
  side('repas', 'mme', rM);
  side('repas', 'voisin', rV);
  setT('repas-bulle', `translate(0 ${(1 - easeOut((lt - 3.6) / 0.35)) * 10})`, rb);
  setT('repas-chatter', `translate(0 ${Math.sin(t * 3) * 3})`, s.id === 'apres' ? fadeWin(lt, 0.2, 3.4) : 0);

  // Récapitulatif
  [0, 1, 2, 3].forEach(j => {
    const a = s.id === 'fin' ? easeOut((lt - 0.5 - j * 0.25) / 0.45) : 0;
    const el = $('tile-' + j); el.style.opacity = a; el.style.transform = `translateY(${(1 - a) * 24}px)`;
  });
  const h = s.id === 'fin' ? easeOut((lt - 0.2) / 0.45) : 0;
  $('recap-h').style.opacity = h;
}
window.render = render;
render(0);
</script></body></html>"""

html = (html.replace("__SVG__", svg).replace("__RECAP__", recap)
        .replace("__SCENES__", json.dumps(SCENES, ensure_ascii=False))
        .replace("__CHIPS__", json.dumps(CHIPS, ensure_ascii=False))
        .replace("__PIVOTS__", json.dumps(P)))
(OUTDIR / "stage.html").write_text(html)
print("ok", round(sum(s["dur"] for s in SCENES), 1), "s")
