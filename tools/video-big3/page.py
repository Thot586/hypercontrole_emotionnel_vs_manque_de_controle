"""Page HTML de la vidéo « Big 3 + 1 : détendre le corps », pilotée image par image.

window.render(t) dessine l'image au temps t (secondes), sans horloge :
la capture appelle render(t) pour chaque image, à 30 images par seconde.
Les textes et le découpage sont dans SCENES, en tête du script.
"""
import json
import shutil
from pathlib import Path

HERE = Path(__file__).parent
OUTDIR = HERE / "out"
OUTDIR.mkdir(exist_ok=True)
FONTS = HERE.parent.parent / "node_modules" / "@fontsource-variable"
for f in ["atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2",
          "atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2",
          "bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
          "bricolage-grotesque/files/bricolage-grotesque-latin-ext-wght-normal.woff2"]:
    shutil.copy(FONTS / f, OUTDIR)

layers = json.load(open(HERE / "out" / "big3_layers.json"))

SCENES = [
    {"id": "affiche", "dur": 4.5, "chip": None, "shot": "wide", "kicker": "Pas à pas",
     "title": "Big 3 + 1 : détendre le corps",
     "lines": ["4 gestes simples, avant un moment difficile.", "Avec Mme R., avant le repas en groupe."]},
    {"id": "quand", "dur": 8.5, "chip": 0, "shot": "wide", "kicker": "Quand ?",
     "title": "Avant un moment difficile",
     "lines": ["Mme R. va déjeuner en groupe.", "Elle est tendue : dos raide, visage fermé.",
               "L’infirmière lui propose 4 gestes, faits ensemble."]},
    {"id": "pencher", "dur": 8.5, "chip": 1, "shot": "wide", "kicker": "Geste 1",
     "title": "Se pencher un peu en arrière",
     "lines": ["Le dos s’appuie sur le dossier.", "Debout, porter le poids vers l’arrière.",
               "Le corps quitte la position d’alerte."]},
    {"id": "respirer", "dur": 11.5, "chip": 2, "shot": "bust", "kicker": "Geste 2",
     "title": "Respirer lentement, profondément",
     "lines": ["Inspirer lentement par le nez.", "Souffler encore plus lentement.",
               "Le cœur ralentit, les épaules se relâchent."]},
    {"id": "sourire", "dur": 8.5, "chip": 3, "shot": "head", "kicker": "Geste 3",
     "title": "Sourire, bouche fermée",
     "lines": ["Un petit sourire, les lèvres fermées.", "Le visage se détend.",
               "Pour les autres, c’est un signal amical."]},
    {"id": "sourcils", "dur": 8.5, "chip": 4, "shot": "head", "kicker": "Geste + 1",
     "title": "Lever les sourcils, un court instant",
     "lines": ["Les sourcils montent, puis redescendent.", "Ce geste dit bonjour, sans un mot.",
               "Les autres le lisent comme un accueil."]},
    {"id": "ensemble", "dur": 11.0, "chip": 5, "shot": "wide", "kicker": "Les 4 gestes",
     "title": "Les 4 gestes, dans l’ordre",
     "list": ["Se pencher en arrière", "Respirer lentement", "Sourire bouche fermée", "Lever les sourcils"],
     "lines": ["L’ensemble prend moins d’une minute.", "D’abord avec elle, puis seule."]},
    {"id": "fin", "dur": 6.5, "chip": None, "shot": "wide", "kicker": "Conclusion",
     "title": "Un corps détendu rend le contact plus facile",
     "lines": ["Les autres se sentent aussi plus à l’aise.", "Avant un repas, un entretien ou une visite."]},
]
CHIPS = ["Quand ?", "1 Se pencher", "2 Respirer", "3 Sourire", "+1 Sourcils", "Ensemble"]


def g(plan, name, extra=""):
    return f'<g id="{plan}-{name}" {extra}>{layers[plan][name]}</g>'


W = layers["W"]
H = layers["H"]
P = layers["pivots"]

svg = f'''<svg class="stage" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">
  <g id="shot-wide"><g transform="translate(500 300) scale(1.08) translate(-500 -256)">
    {g("wide", "chair")}
    {g("wide", "nurse")}
    {g("wide", "legs")}
    <g id="wide-torso">
      {g("wide", "upper")}
      {g("wide", "eye")}
      <g id="wide-browg">{layers["wide"]["brow"]}</g>
      {g("wide", "mouth_flat")}
      {g("wide", "mouth_smile")}
    </g>
    {g("wide", "arrow_back")}
    <g id="wide-bubbleg">{layers["wide"]["bubble"]}
      <text x="760" y="60" class="bubble">Faites les 4 gestes</text>
      <text x="760" y="100" class="bubble">avec moi.</text>
    </g>
  </g></g>
  <g id="shot-bust">
    <g id="bust-bodyg">{layers["bust"]["body"]}</g>
    <g id="bust-upg">{layers["bust"]["arms"]}{layers["bust"]["head"]}</g>
    <g id="bust-airg">{layers["bust"]["air_out"]}</g>
  </g>
  <g id="shot-head">
    {g("head", "head")}
    {g("head", "eyes")}
    <g id="head-browg">{layers["head"]["brows"]}</g>
    <g id="head-marksg">{layers["head"]["brow_marks"]}</g>
    <path id="head-mouth" fill="none" stroke="#141818" stroke-linecap="round" stroke-width="{P["face_T"] * 0.95:.1f}"/>
  </g>
</svg>'''

html = """<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<style>
@font-face { font-family: 'Atk'; src: url('atkinson-hyperlegible-next-latin-wght-normal.woff2') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Atk'; src: url('atkinson-hyperlegible-next-latin-ext-wght-normal.woff2') format('woff2'); font-weight: 200 800; unicode-range: U+0100-024F, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF; }
@font-face { font-family: 'Bri'; src: url('bricolage-grotesque-latin-wght-normal.woff2') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'Bri'; src: url('bricolage-grotesque-latin-ext-wght-normal.woff2') format('woff2'); font-weight: 200 800; unicode-range: U+0100-024F, U+1E00-1EFF; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1920px; height: 1080px; overflow: hidden; background: #edf0f3; color: #15202b; font-family: 'Atk', Arial, sans-serif; }
.frame { position: relative; width: 1920px; height: 1080px; }
.top { position: absolute; left: 60px; right: 60px; top: 34px; height: 92px; display: flex; align-items: center; gap: 14px; }
.chip { display: flex; align-items: center; gap: 10px; height: 64px; padding: 0 24px; border-radius: 32px; background: #ffffff;
        border: 2px solid rgb(21 32 43 / 0.12); font: 650 30px 'Bri', Arial, sans-serif; color: #5f6b78; white-space: nowrap; }
.chip .ck { width: 30px; height: 30px; border-radius: 50%; background: #26734f; display: none; place-items: center; }
.chip .ck svg { width: 18px; height: 18px; }
.chip.done { color: #26734f; border-color: rgb(38 115 79 / 0.35); background: #e1f1e8; }
.chip.done .ck { display: grid; }
.chip.cur { color: #ffffff; background: #1a427f; border-color: #1a427f; }
.card { position: absolute; left: 60px; top: 150px; width: 1080px; height: 810px; border-radius: 36px; background: #ffffff;
        box-shadow: 0 2px 4px rgb(21 32 43 / 0.06), 0 18px 40px rgb(21 32 43 / 0.08); overflow: hidden; }
.stage { position: absolute; left: 20px; top: 70px; width: 1040px; height: 666px; }
.bubble { font: 650 36px 'Bri', Arial, sans-serif; fill: #15202b; text-anchor: middle; }
.pacer { position: absolute; left: 90px; right: 90px; bottom: 44px; height: 70px; display: flex; align-items: center; gap: 24px; }
.pacer .lab { width: 230px; font: 700 34px 'Bri', Arial, sans-serif; color: #1a427f; }
.pacer .bar { flex: 1; height: 22px; border-radius: 11px; background: #e4edf9; overflow: hidden; }
.pacer .fill { height: 100%; width: 100%; transform-origin: left center; background: #2457a6; border-radius: 11px; }
.panel { position: absolute; left: 1200px; right: 70px; top: 190px; }
.kicker { display: inline-flex; align-items: center; height: 56px; padding: 0 24px; border-radius: 28px; background: #e4edf9; color: #1a427f;
          font: 700 32px 'Bri', Arial, sans-serif; }
.kicker.pas { background: #26734f; color: #fff; }
h1 { margin-top: 28px; font: 760 66px/1.08 'Bri', Arial, sans-serif; letter-spacing: -0.01em; }
.lines { margin-top: 34px; display: grid; gap: 18px; }
.lines p { font-size: 42px; line-height: 1.25; }
.list { margin-top: 30px; display: grid; gap: 14px; list-style: none; padding: 0; }
.list li { display: flex; align-items: center; gap: 18px; font: 650 38px 'Atk', Arial, sans-serif; color: #5f6b78; }
.list li .n { width: 62px; height: 52px; border-radius: 26px; display: grid; place-items: center; background: #eef1f5; font: 750 30px 'Bri', Arial, sans-serif; }
.list li.on { color: #15202b; }
.list li.on .n { background: #26734f; color: #fff; }
.band { position: absolute; left: 1200px; right: 70px; top: 190px; }
.foot { position: absolute; left: 60px; right: 60px; bottom: 30px; font-size: 28px; color: #3f4c59; display: flex; justify-content: space-between; }
/* Version téléphone, recomposée en hauteur : le dessin en haut, le texte dessous, en plus grand. */
body.portrait, body.portrait .frame { width: 1080px; height: 1520px; }
.portrait .top { left: 40px; right: 40px; top: 30px; height: auto; flex-wrap: wrap; gap: 10px; }
.portrait .chip { height: 58px; padding: 0 20px; font-size: 30px; }
.portrait .card { left: 40px; top: 190px; width: 1000px; height: 650px; border-radius: 30px; }
.portrait .stage { left: 0; top: 0; width: 1000px; height: 640px; }
.portrait .pacer { left: 60px; right: 60px; bottom: 18px; }
.portrait .panel { left: 60px; right: 60px; top: 880px; }
.portrait .kicker { height: 58px; font-size: 32px; }
.portrait h1 { margin-top: 20px; font-size: 64px; }
.portrait .lines { margin-top: 22px; gap: 12px; }
.portrait .lines p { font-size: 48px; line-height: 1.2; }
.portrait .list { margin-top: 18px; gap: 8px; }
.portrait .list li { font-size: 42px; }
.portrait .ensemble-lines .lines { display: none; }
.portrait .foot { left: 60px; right: 60px; bottom: 26px; font-size: 26px; }
</style></head>
<body><div class="frame">
  <div class="top" id="top"></div>
  <div class="card">__SVG__
    <div class="pacer" id="pacer"><div class="lab" id="pacer-lab">Inspirer</div><div class="bar"><div class="fill" id="pacer-fill"></div></div></div>
  </div>
  <div class="panel" id="panel"></div>
  <div class="foot"><span>D’après T. R. Lynch, 2018, thérapie RO-DBT. Mme R. est un cas fictif.</span></div>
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
window.SCENES = SCENES.map(s => ({ id: s.id, t0: s.t0, dur: s.dur, kicker: s.kicker, title: s.title }));

const $ = (id) => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const ramp = (t, a, b) => ease((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;

// Barre d'étapes
$('top').innerHTML = CHIPS.map((c, i) => `<div class="chip" id="chip-${i}"><span class="ck">${CHECK}</span>${c}</div>`).join('');

function panelHTML(s) {
  const kick = `<span class="kicker${s.id === 'affiche' ? ' pas' : ''}">${s.kicker}</span>`;
  const list = s.list ? `<ul class="list">${s.list.map((x, i) => `<li id="li-${i}"><span class="n">${i === 3 ? '+1' : i + 1}</span>${x}</li>`).join('')}</ul>` : '';
  const lines = s.lines.map((l, i) => `<p id="ln-${i}">${l}</p>`).join('');
  return `${kick}<h1>${s.title}</h1>${list}<div class="lines">${lines}</div>`;
}
let shownPanel = -1;

function setT(el, tf, op) { if (!el) return; if (tf !== undefined) el.setAttribute('transform', tf); if (op !== undefined) el.style.opacity = op; }

function render(t) {
  let i = SCENES.findIndex(s => t < s.t0 + s.dur);
  if (i < 0) i = SCENES.length - 1;
  const s = SCENES[i];
  const lt = t - s.t0;

  // Panneau de texte : fondu à l'entrée de chaque scène, lignes l'une après l'autre
  if (shownPanel !== i) { $('panel').innerHTML = panelHTML(s); shownPanel = i; }
  const pin = easeOut(lt / 0.45);
  $('panel').style.opacity = pin;
  $('panel').style.transform = `translateY(${(1 - pin) * 18}px)`;
  const base = s.list ? 0.9 + 4 * 1.0 : 0.9;
  s.lines.forEach((_, k) => {
    const el = $('ln-' + k);
    const a = easeOut((lt - (base + k * 1.1)) / 0.5);
    el.style.opacity = a; el.style.transform = `translateY(${(1 - a) * 14}px)`;
  });

  // Barre d'étapes
  CHIPS.forEach((_, k) => {
    const el = $('chip-' + k);
    const cur = s.chip === k;
    const done = (s.chip !== null && k < s.chip) || s.id === 'fin' || s.id === 'affiche';
    el.className = 'chip' + (cur ? ' cur' : done ? ' done' : '');
  });

  // Plans : fondu enchaîné quand le plan change
  const prev = i > 0 ? SCENES[i - 1] : null;
  const cut = prev && (prev.shot !== s.shot || s.id === 'quand' || s.id === 'ensemble');
  const shotIn = cut ? ease(lt / 0.5) : 1;
  ['wide', 'bust', 'head'].forEach(sh => {
    let op = 0;
    if (sh === s.shot) op = shotIn;
    else if (cut && prev && sh === prev.shot && prev.shot !== s.shot) op = 1 - shotIn;
    $('shot-' + sh).style.opacity = op;
  });
  if (cut && prev && prev.shot === s.shot) $('shot-' + s.shot).style.opacity = Math.abs(1 - 2 * clamp(lt / 0.5)) ;

  // État par défaut du plan large
  let lean = 6, smile = 0, brow = 0, bubble = 0, arrow = 0, breath = 0;
  if (s.id === 'affiche' || s.id === 'fin') { lean = -16; smile = 1; }
  if (s.id === 'quand') { bubble = ease((lt - 1.4) / 0.5); }
  if (s.id === 'pencher') {
    lean = lerp(6, -16, ramp(lt, 1.2, 3.0));
    arrow = clamp((lt - 0.6) / 0.4) * (1 - clamp((lt - 4.2) / 0.5));
  }
  if (s.id === 'ensemble') {
    lean = lerp(6, -16, ramp(lt, 0.9, 2.1));
    const b1 = ramp(lt, 2.4, 3.6), b2 = ramp(lt, 3.6, 5.2);
    breath = b1 * (1 - b2);
    smile = ramp(lt, 5.4, 6.1);
    const up = ramp(lt, 6.5, 6.8), down = ramp(lt, 7.2, 7.6);
    brow = up * (1 - down);
    // la liste suit les gestes
    const marks = [2.1, 5.2, 6.1, 7.6];
    marks.forEach((m, k) => { const el = $('li-' + k); if (el) el.className = lt >= m ? 'on' : ''; });
  }
  const [hx, hy] = P.wide_hip;
  setT($('wide-torso'), `rotate(${lean} ${hx} ${hy}) translate(0 ${-breath * 4}) scale(1 ${1 + breath * 0.012})`);
  setT($('wide-mouth_flat'), undefined, 1 - smile);
  setT($('wide-mouth_smile'), undefined, smile);
  setT($('wide-browg'), `translate(0 ${-brow * 9})`);
  setT($('wide-bubbleg'), `translate(0 ${(1 - bubble) * 10})`, bubble);
  setT($('wide-arrow_back'), undefined, arrow);
  $('wide-bubbleg').style.display = bubble > 0.001 ? '' : 'none';

  // Buste qui respire : inspirer 3 s, souffler 5 s, 1 cycle puis le début du 2e
  let b = 0, air = 0, lab = 'Inspirer', fill = 0;
  if (s.id === 'respirer') {
    const c0 = 1.0, ins = 3.0, exh = 5.0;
    const u = lt - c0;
    const cyc = ins + exh;
    const k = u < 0 ? -1 : u % cyc;
    if (u < 0) { b = 0; fill = 0; lab = 'Inspirer'; }
    else if (k < ins) { b = ease(k / ins); fill = k / ins; lab = 'Inspirer'; }
    else { const e = (k - ins) / exh; b = 1 - ease(e); fill = 1 - e; lab = 'Souffler'; air = clamp(e * 3) * (1 - clamp((e - 0.75) / 0.25)); }
  }
  const [bx, by] = P.bust_base;
  setT($('bust-bodyg'), `translate(${bx} ${by}) scale(${1 + b * 0.05} ${1 + b * 0.06}) translate(${-bx} ${-by})`);
  setT($('bust-upg'), `translate(0 ${-b * 14})`);
  const airK = s.id === 'respirer' ? ((lt - 1 - 3) % 8) / 5 : 0;
  setT($('bust-airg'), `translate(${clamp(airK) * 60} 0)`, air);
  $('pacer').style.opacity = s.id === 'respirer' ? shotIn : 0;
  $('pacer-lab').textContent = lab;
  $('pacer-fill').style.transform = `scaleX(${clamp(fill)})`;

  // Visage de face : sourire, puis sourcils levés un court instant (2 fois)
  let sm = 0, br = 0;
  if (s.id === 'sourire') sm = ramp(lt, 1.4, 2.6);
  if (s.id === 'sourcils') {
    sm = 1;
    const wag = (a) => ramp(lt, a, a + 0.28) * (1 - ramp(lt, a + 0.75, a + 1.15));
    br = Math.max(wag(1.3), wag(4.3));
  }
  const [mx, my] = P.face_mouth;
  const R = P.face_R;
  const half = lerp(0.19, 0.23, sm) * R;
  const ends = my - lerp(0, 0.07, sm) * R;
  const ctrl = my + lerp(0, 0.17, sm) * R;
  $('head-mouth').setAttribute('d', `M ${mx - half} ${ends} Q ${mx} ${ctrl} ${mx + half} ${ends}`);
  setT($('head-browg'), `translate(0 ${-br * 0.13 * R})`);
  setT($('head-marksg'), undefined, clamp(br * 1.4 - 0.3));
}
window.render = render;
render(0);
</script></body></html>"""

html = (html.replace("__SVG__", svg)
        .replace("__SCENES__", json.dumps(SCENES, ensure_ascii=False))
        .replace("__CHIPS__", json.dumps(CHIPS, ensure_ascii=False))
        .replace("__PIVOTS__", json.dumps(P)))
open(OUTDIR / "stage.html", "w").write(html)
print("ok", round(sum(s["dur"] for s in SCENES), 1), "s")
