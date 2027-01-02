/* La scène de la vidéo, dessinée image par image dans un canevas. page.py remplace les 3 listes ci-dessous. */
const SCENES = __SCENES__;
const CHIPS = __CHIPS__;
const PLANS = __PLANS__;
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PORTRAIT = location.search.includes('portrait');
if (PORTRAIT) document.body.classList.add('portrait');
const F = PLANS[PORTRAIT ? 'portrait' : 'large'], DOSSIER = PORTRAIT ? 'portrait/' : 'large/';
const PXM = 880; // pixels par mètre sur les images peintes
let start = 0;
for (const s of SCENES) { s.t0 = start; s.duree = s.pauses.reduce((n, p) => n + p[1], s.dur); start += s.duree; }
window.TOTAL = start;
window.SCENES = SCENES.map(s => ({ id: s.id, t0: s.t0, dur: s.duree }));
// Le temps de l'action : il s'arrête pendant une pause, puis repart.
const action = (s, t) => { for (const [a, n] of s.pauses) { if (t <= a) break; t = Math.max(a, t - n); } return t; };

const $ = (id) => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const ramp = (t, a, b) => ease((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const fadeWin = (t, a, b, f = 0.35) => clamp((t - a) / f) * (1 - clamp((t - b) / f));
// Sourcils levés un court instant : monte vite, tient, redescend.
const flash = (t, a) => ramp(t, a, a + 0.2) * (1 - ramp(t, a + 0.75, a + 1.05));

$('chips').innerHTML = CHIPS.map((c, i) => `<div class="chip" id="chip-${i}"><span class="ck">${CHECK}</span><span id="chip-l-${i}">${c[0]}</span></div>`).join('');

// ---------------------------------------------------------------- les images
const IMG = {};
const noms = new Set(['fond', 'panneau', 'porte']);
(function cherche(v) {
  if (Array.isArray(v) && typeof v[0] === 'string') noms.add(v[0]);
  else if (v && typeof v === 'object') Object.values(v).forEach(cherche);
})(F);
window.PRET = Promise.all([
  ...[...noms].map(async (n) => { const i = new Image(); i.src = DOSSIER + n + '.webp'; await i.decode(); IMG[n] = await createImageBitmap(i); }),
  ...['650 38px Bri', '700 30px Bri', '700 24px Bri', '560 52px Atk'].map(f => document.fonts.load(f, 'Aé’')),
  ...[...document.images].map(i => i.decode()),
]).then(() => render(0));

const toile = $('scene'), secours = document.createElement('canvas');
for (const c of [toile, secours]) { c.width = F.W; c.height = F.H; }
const PRINCIPALE = toile.getContext('2d'), AUTRE = secours.getContext('2d');
let g = PRINCIPALE;

function pose(n, X, Y, alpha = 1, net = true) {
  if (alpha <= 0) return;
  g.globalAlpha = alpha;
  const x = X + n[1], y = Y + n[2];
  g.drawImage(IMG[n[0]], net ? Math.round(x) : x, net ? Math.round(y) : y);
  g.globalAlpha = 1;
}

// ---------------------------------------------------------------- les mines
// etats : [à partir de, haut du visage, bouche]. '' est la mine calme, peinte avec la tête. Une mine passe dans l'autre en 0,3 s.
function mine(t, etats) {
  let i = 0;
  etats.forEach((e, j) => { if (t >= e[0]) i = j; });
  const k = i ? ease((t - etats[i][0]) / 0.3) : 1;
  return [1, 2].flatMap(c => (i && etats[i - 1][c] === etats[i][c] ? [[etats[i][c], 1]] : [...(i ? [[etats[i - 1][c], 1 - k]] : []), [etats[i][c], k]]));
}
const parle = (t) => ['bouche-parle', '', 'bouche-ouverte', 'bouche-parle', ''][Math.floor(t * 7) % 5];
const dit = (m, t) => [...m.filter(([n]) => !n.startsWith('bouche')), [parle(t), 1]];
// Un clignement : les yeux fermés pendant 0,12 s.
function cligne(m, t, decale) {
  if ((t + decale) % 3.7 > 0.12 || m.some(([n]) => n.includes('fermes') || n.includes('hauts'))) return m;
  const haut = ['inquiets', 'doux'].find(h => m.some(([n, a]) => n.startsWith('haut-' + h) && a > 0.5)) || 'calmes';
  return [...m.filter(([n]) => !n.startsWith('haut')), [`haut-${haut}-fermes`, 1]];
}
// Les sourcils qui montent : h va de 0 à 1.
function sourcils(m, h) {
  return [...m.map(([n, a]) => [n, n.startsWith('haut') ? a * (1 - h) : a]), ['haut-hauts-ouverts', h]];
}
function visage(p, X, Y, tete, m) {
  const dx = tete ? tete[0] - p.ref[0] : 0, dy = tete ? tete[1] - p.ref[1] : 0;
  for (const [n, a] of m) if (n) pose(p.mines[n], X + dx, Y + dy, a, false);
}

// ---------------------------------------------------------------- les signes
function trait(pts, l, couleur, alpha) {
  if (alpha <= 0) return;
  g.globalAlpha = alpha; g.strokeStyle = couleur; g.lineWidth = l; g.lineCap = g.lineJoin = 'round';
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.globalAlpha = 1;
}
// La tension : 3 traits en zigzag autour de la tête de Mme R.
const ZIGZAGS = [[-1.42, -0.50, -125], [-0.30, -1.62, -92], [1.02, -1.18, -52]];
const ZIGZAG_COIN = [[0, 0, 0], [0, 0, 0], [0, 0, -34]]; // très près : dans le coin du cadre, en entier
const ZIGZAGS_PRES = [[0, 0, 0], [-1.24, -0.38, -122], [1.16, -0.74, -34]]; // de près : de chaque côté, sous le haut du cadre
function tension(X, Y, r, alphas, t, signes = ZIGZAGS) {
  signes.forEach(([dx, dy, ang], j) => {
    const a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), pas = 0.20 * r, amp = 0.13 * r;
    const x0 = X + dx * r + Math.sin(t * 5.2) * 1.5, y0 = Y + dy * r + Math.cos(t * 4.4 + j) * 1.5;
    trait([0, 1, 2, 3, 4].map(i => { const s = i % 2 ? 1 : -1; return [x0 + ux * pas * i - uy * amp * s, y0 + uy * pas * i + ux * amp * s]; }), Math.max(4, 0.085 * r), '#b5523c', alphas[j]);
  });
}
function rond(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// Le brouhaha de la salle : 3 petites bulles griffonnées.
function brouhaha(x, y, k, t, alpha) {
  if (alpha <= 0) return;
  // sur le téléphone, en ligne : elles passent au-dessus de la tête et des zigzags de Mme R.
  (PORTRAIT ? [[0, 0, 92], [112, -20, 76], [206, 2, 66]] : [[0, -30, 92], [10, 36, 76], [-6, 94, 66]]).forEach(([dx, dy, w], j) => {
    const X = x + dx * k, Y = y + dy * k + Math.sin(t * 3 + j * 1.7) * 3;
    g.globalAlpha = alpha; g.fillStyle = '#fffdf8'; g.strokeStyle = '#b9b2a3'; g.lineWidth = 2.5;
    rond(X, Y, w * k, 46 * k, 18 * k); g.fill(); g.stroke();
    trait([[14, 24], [w * 0.38, 16], [w * 0.60, 30], [w - 14, 20]].map(([a, b]) => [X + a * k, Y + b * k]), 3.5 * k, '#7d8790', alpha);
  });
}
// Une bulle : le texte au milieu, la pointe vers la tête de qui parle.
function bulle(lignes, x, y, px, [tx, ty], fond, alpha, glisse) {
  if (alpha <= 0) return;
  g.font = `650 ${px}px Bri, Arial, sans-serif`;
  const w = Math.max(...lignes.map(l => g.measureText(l).width)) + px * 1.5, h = lignes.length * px * 1.16 + px * 0.85;
  const x0 = clamp(x - w / 2, 24, F.W - 24 - w), y0 = y - h + glisse, b = clamp(tx, x0 + 46, x0 + w - 46);
  g.globalAlpha = alpha; g.fillStyle = fond; g.strokeStyle = 'rgb(21 32 43 / 0.28)'; g.lineWidth = 2.5; g.lineJoin = 'round';
  rond(x0, y0, w, h, 26); g.fill(); g.stroke();
  const aCote = ty < y + 8, bout = [tx, ty + glisse]; // la tête est à la hauteur de la bulle : la pointe sort du côté droit
  for (const [dedans, fin] of [[2, 'fill'], [0, 'stroke']]) {
    const [p, q] = aCote ? [[x0 + w - dedans, y0 + h / 2 - 15], [x0 + w - dedans, y0 + h / 2 + 15]] : [[b - 18, y0 + h - dedans], [b + 14, y0 + h - dedans]];
    g.beginPath(); g.moveTo(...p); g.lineTo(...bout); g.lineTo(...q); g[fin]();
  }
  g.fillStyle = '#15202b'; g.textAlign = 'center'; g.textBaseline = 'middle';
  lignes.forEach((l, i) => g.fillText(l, x0 + w / 2, y0 + px * 0.47 + px * 1.16 * (i + 0.5)));
  g.globalAlpha = 1;
}
const BULLES = { mme: '#dfe9f6', soignant: '#d8ebe5', voisine: '#e8e2f3' };

// ---------------------------------------------------------------- les 4 plans
const CALME = 'haut-calmes-ouverts', INQUIET = 'haut-inquiets-ouverts', DOUX = 'haut-doux-ouverts'; // DOUX : Mme R., une fois détendue
const sansCalme = (m) => m.map(([n, a]) => [n === CALME ? '' : n, a]);
const centre = (p, X, Y, tete, e) => [X + tete[0] - 10 * e * (p.sens || 1), Y + tete[1] - 19 * e, 108 * e]; // le milieu et le rayon d'une tête

function couloir(id, t, temps) {
  const P = F.couloir, e = P.e, M = P.gens.mme, S = P.gens.soignant, Y = P.sol;
  const fin = M.images.length - 1;
  let uM = 0, uS = 0.3, mM = [['', 1]], mS = [['', 1]], zz = [1, 1, 1], bi = 0, bm = 0, bruit = 1, assis = 1, marche = null;
  if (id === 'affiche') { uM = uS = 1; mS = [['bouche-sourire', 1]]; mM = [[DOUX, 1], ...mS]; zz = [0, 0, 0]; bruit = 0; }
  if (id === 'avant') {
    const arrive = 6.0, metres = Math.min(1.9, (F.W - P.soignant) / (PXM * e) + 0.45), part = arrive - metres / 1.0;
    assis = ease((t - arrive) / 0.4);
    if (t > part && assis < 1) marche = { x: P.soignant + Math.max(0, arrive - t) * PXM * e, pas: Math.max(0, arrive - t) / 1.2 };
    mM = mine(t, [[0, INQUIET, 'bouche-serree'], [11.3, INQUIET, '']]);
    if (t > 10.3 && t < 11.1) mM = dit(mM, t);
    mS = mine(t, [[0, '', ''], [9.4, '', 'bouche-sourire']]);
    if (t > 7.3 && t < 9.3) mS = dit(mS, t);
    bi = fadeWin(t, 7.2, 13.2); bm = fadeWin(t, 10.2, 13.2); bruit = 1 - 0.75 * clamp((t - 9.9) / 0.3);
  }
  if (id === 'geste1') {
    uS = lerp(0.3, 1, ramp(t, 2.4, 3.6)); uM = ramp(t, 3.0, 4.6);
    zz = [1 - ramp(t, 4.7, 5.3), 1, 1];
    mM = mine(t, [[0, INQUIET, ''], [6.2, INQUIET, '']]); mS = [['bouche-sourire', 1]]; bruit = 0.6;
  }
  g.drawImage(IMG.fond, 0, 0);
  pose(P.porte, 0, 0);
  // la plaque de la porte
  const [pl, ph] = P.porte_taille, cx = P.porte[1] + pl / 2, cy = P.porte[2] + ph * 0.20, tp = PORTRAIT ? 23 : 25;
  g.font = `700 ${tp}px Bri, Arial, sans-serif`;
  const lp = g.measureText('Salle à manger').width + tp * 1.3;
  g.fillStyle = '#fffdf8'; g.strokeStyle = '#b9b2a3'; g.lineWidth = 2.5; rond(cx - lp / 2, cy - tp, lp, tp * 2, 8); g.fill(); g.stroke();
  g.fillStyle = '#15202b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Salle à manger', cx, cy + 1);
  brouhaha(P.porte[1] + pl + (PORTRAIT ? 12 : 26), P.porte[2] + (PORTRAIT ? 4 : 20), PORTRAIT ? 0.86 : 1.1, temps, bruit);
  if (marche) pose(P.marche[marche.pas ? [0, 1, 2, 1][Math.floor(marche.pas * 4) % 4] : 1], marche.x, Y, 1 - assis);
  const iM = Math.round(uM * fin), iS = Math.round(uS * fin);
  pose(M.chaise, P.mme, Y); pose(S.chaise, P.soignant, Y);
  pose(M.images[iM], P.mme, Y); visage(M, P.mme, Y, M.tetes[iM], sansCalme(cligne(mM, temps, 0.9)));
  if (assis > 0) {
    pose(S.images[iS], P.soignant, Y, assis);
    if (assis >= 1) visage(S, P.soignant, Y, S.tetes[iS], cligne(mS, temps, 2.6));
  }
  const [hx, hy, r] = centre({}, P.mme, Y, M.tetes[iM], e);
  tension(hx, hy, r, zz, temps);
  const [sx, sy] = centre({ sens: -1 }, P.soignant, Y, S.tetes[iS], e), px = 40;
  bulle(['4 gestes ensemble,', 'avant d’y aller ?'], sx, sy - r * 1.55, px, [sx, sy - r * 1.18], BULLES.soignant, bi, (1 - easeOut((t - 7.2) / 0.35)) * 10);
  bulle(['D’accord.'], hx + r * 0.2, hy - r * 2.85, px, [hx + r * 0.25, hy - r * 2.5], BULLES.mme, bm, (1 - easeOut((t - 10.2) / 0.35)) * 10);
}

function panneau(x0, y0, x1, y1) {
  rond(x0, y0, x1 - x0, y1 - y0, 40); g.clip();
  const k = Math.max((x1 - x0) / IMG.panneau.width, (y1 - y0) / IMG.panneau.height);
  g.drawImage(IMG.panneau, x0, y0, IMG.panneau.width * k, IMG.panneau.height * k);
}

// Respirer ensemble. Le soignant donne le rythme, Mme R. suit de 0,3 s.
function souffle(id, u) {
  if (id !== 'geste2') return { b: 0 };
  const x = u - 2.4, ins = 3.0, exh = 5.0, cyc = ins + exh;
  if (x < 0 || x >= cyc * 1.4) return { b: x < 0 ? 0 : 0.35 * ease((x - cyc * 1.4) / 0.8) };
  const m = x % cyc;
  if (m < ins) return { b: ease(m / ins), phase: 'in' };
  const p = (m - ins) / exh;
  return { b: 1 - ease(p), phase: 'out', p, air: clamp(p * 5) * (1 - clamp((p - 0.78) / 0.2)) };
}
function respirer(id, t, temps) {
  const P = F.souffle, e = P.e, Y = P.sol;
  g.drawImage(IMG.fond, 0, 0); g.save(); panneau(...P.panneau);
  for (const [qui, sens, retard] of [['mme', 1, 0.3], ['soignant', -1, 0]]) {
    const G = P.gens[qui], X = P[qui], s = souffle(id, t - retard);
    pose(G.chaise, X, Y); pose(G.images[Math.round(s.b * (G.images.length - 1))], X, Y);
    const ouverts = qui === 'mme' ? INQUIET : '', fermes = qui !== 'mme' ? 'haut-calmes-fermes' : t < 10.5 ? 'haut-inquiets-fermes' : 'haut-doux-fermes';
    const m = t < 2.1 ? [[ouverts, 1], [qui === 'mme' ? '' : 'bouche-sourire', 1 - ramp(t, 1.6, 2.1)]] : [[fermes, 1]];
    const souffle_ = s.phase === 'out' ? clamp(s.p * 12) * (1 - clamp((s.p - 0.9) * 12)) : 0;
    if (souffle_ > 0) m.push(['bouche-o', souffle_]);
    if (!s.phase && t > 10) m.push(['bouche-sourire', ramp(t, 13.2, 13.5) * 0 + ease((t - 13.0) / 0.4)]);
    visage(G, X, Y, G.tetes, m);
    const [hx, hy, r] = centre({ sens }, X, Y, G.tetes, e);
    if (qui === 'mme') tension(hx, hy, r, [0, id === 'geste2' ? 1 - ramp(t, 10.4, 11.0) : 1, 1], temps, ZIGZAGS_PRES);
    if (souffle_ > 0) for (let k = 0; k < 3; k++) { // l'air qui sort, devant la bouche, et qui avance
      const f = (s.p * 2.2) % 1 * 0.5;
      trait([0, 1, 2, 3, 4, 5, 6].map(i => { const v = 0.05 + i * (k === 1 ? 0.10 : 0.082); return [hx + sens * r * (1.10 + v + f * 0.5), hy + r * (0.60 + (k - 1) * 0.22 * (1 + v) + 0.045 * Math.sin(7 * v + k))]; }), 5, '#6f9fc0', s.air * 0.9);
    }
  }
  const s = souffle(id, t), R = PORTRAIT ? [58, 26] : [80, 50], a = id === 'geste2' ? clamp((t - 2.0) / 0.4) * (1 - clamp((t - 13.0) / 0.4)) : 0;
  if (a > 0) {
    const x = (P.panneau[0] + P.panneau[2]) / 2, y = P.panneau[1] + (PORTRAIT ? 150 : 300);
    g.globalAlpha = a; g.fillStyle = '#ffffff'; g.strokeStyle = '#1a427f'; g.lineWidth = 5;
    g.beginPath(); g.arc(x, y, R[0] + R[1] * s.b, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#1a427f'; g.font = `700 ${PORTRAIT ? 23 : 30}px Bri, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(s.phase === 'out' ? 'Souffler' : 'Inspirer', x, y + 1); g.globalAlpha = 1;
  }
  g.restore();
}

function visages(id, t, temps) {
  const P = F.visages;
  let mM, mS, hM = 0, hS = 0, z = 0;
  if (id === 'geste3') {
    mS = mine(t, [[0, '', ''], [2.5, '', 'bouche-sourire']]);
    mM = mine(t, [[0, INQUIET, ''], [3.7, DOUX, 'bouche-sourire']]);
    z = 1 - ramp(t, 4.8, 5.4);
  } else {
    mS = [['bouche-sourire', 1]]; mM = [[DOUX, 1], ...mS];
    hS = Math.max(flash(t, 2.6), flash(t, 6.6)); hM = Math.max(flash(t, 3.7), flash(t, 7.6));
  }
  g.drawImage(IMG.fond, 0, 0);
  const [[a0, b0], [, , a1, b1]] = P.panneaux; // entre les 2 cadres : la couleur du papier
  g.fillStyle = '#fbf4e8'; rond(a0, b0, a1 - a0, b1 - b0, 40); g.fill();
  [['mme', mM, hM, 1], ['soignant', mS, hS, -1]].forEach(([qui, m, h, sens], i) => {
    const [x0, y0, x1, y1] = P.panneaux[i], G = P.gens[qui], X = (x0 + x1) / 2 - sens * 8, Y = y0 + P.haut;
    g.save(); panneau(x0, y0, x1, y1);
    pose(G.image, X, Y);
    visage(G, X, Y, null, h > 0 ? sourcils(m, h) : cligne(m, temps, qui === 'mme' ? 1.7 : 3.3));
    if (qui === 'mme') { const r = (PORTRAIT ? 120 : 150) * P.e; tension(x1 - 22 - 0.8 * r, y0 + 26 + 0.58 * r, r, [0, 0, z], temps, ZIGZAG_COIN); }
    g.restore();
  });
}

function repas(id, t, temps) {
  const P = F.repas, e = P.e, X = P.x, Y = P.sol, D = P.gens.voisine, Yd = Y - 26 * e / 0.43, Xd = X + 125 * e; // sa main passe à côté de Mme R.
  const leve = ease((t - 3.3) / 0.35) * (1 - ease((t - 6.6) / 0.4)), b = fadeWin(t, 3.6, 7.8);
  g.drawImage(IMG.fond, 0, 0);
  pose(P.debout[0], Xd, Yd, leve > 0.5 ? 1 - (leve - 0.5) * 2 : 1); pose(P.debout[1], Xd, Yd, clamp(leve * 2));
  let m = mine(t, [[0, '', ''], [4.6, '', 'bouche-sourire']]);
  if (t > 3.7 && t < 4.5) m = dit(m, t);
  visage(D, Xd, Yd, null, cligne(m, temps, 0.4));
  pose(P.devant, X, Y);
  const lever = flash(t, 4.9);
  const mM = mine(t, [[0, DOUX, ''], [1.4, DOUX, 'bouche-sourire']]);
  visage(P.gens.mme, X, Y, P.gens.mme.tetes, lever > 0 ? sourcils(mM, lever) : cligne(mM, temps, 2.0));
  visage(P.gens.voisin, X, Y, P.gens.voisin.tetes, cligne(mine(t, [[0, '', ''], [5.6, '', 'bouche-sourire']]), temps, 3.1));
  const tete = P.debout[0][2] + Yd, r = 108 * e * P.fond;
  bulle(['Bonjour !'], Xd - r * (PORTRAIT ? 4.6 : 4.0), tete + r * (PORTRAIT ? 1.75 : 1.85), PORTRAIT ? 42 : 40, [Xd - r * 1.35, tete + r * 1.1], BULLES.voisine, b, (1 - easeOut((t - 3.6) / 0.35)) * 10);
}

const PLAN = { couloir, bustes: respirer, visages, repas, recap: () => g.drawImage(IMG.fond, 0, 0) };

// ---------------------------------------------------------------- une image de la vidéo
let capText = null;
function render(t) {
  let i = SCENES.findIndex(s => t < s.t0 + s.duree);
  if (i < 0) i = SCENES.length - 1;
  const s = SCENES[i], lt = action(s, t - s.t0), prev = i > 0 ? SCENES[i - 1] : null;
  document.body.dataset.scene = s.id;

  // Plans : fondu enchaîné quand le plan change.
  const change = prev && (prev.shot !== s.shot || prev.id === 'affiche'), k = change ? ease(lt / 0.6) : 1;
  g = PRINCIPALE;
  if (k < 1) {
    PLAN[prev.shot](prev.id, prev.dur, t);
    g = AUTRE; PLAN[s.shot](s.id, lt, t);
    PRINCIPALE.globalAlpha = k; PRINCIPALE.drawImage(secours, 0, 0); PRINCIPALE.globalAlpha = 1;
  } else PLAN[s.shot](s.id, lt, t);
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
    $('card').style.opacity = easeOut((lt - 0.15) / 0.4) * (1 - ease((lt - 2.0) / 0.35));
    $('card').style.transform = `translateX(-50%) translateY(${(1 - easeOut((lt - 0.15) / 0.4)) * 18}px) scale(${0.97 + 0.03 * easeOut((lt - 0.15) / 0.4)})`;
  } else { $('card').style.opacity = 0; }

  // Sous-titre : la phrase en cours, en fondu
  let beat = null, bStart = 0, bEnd = s.dur;
  s.beats.forEach((b, j) => { if (lt >= b[0]) { beat = b[1]; bStart = b[0]; bEnd = j + 1 < s.beats.length ? s.beats[j + 1][0] : s.dur; } });
  if (beat !== capText) { $('cap').textContent = (beat || '').replace(/\|/g, PORTRAIT ? '\n' : ' ').replace(/Mme R\./g, 'Mme\u00a0R.').replace(/ (lui|elle)\./g, '\u00a0$1.'); capText = beat; }
  $('cap').style.opacity = beat ? easeOut((lt - bStart) / 0.3) * (1 - clamp((lt - (bEnd - 0.25)) / 0.25)) : 0;

  // Récapitulatif
  [0, 1, 2, 3].forEach(j => {
    const a = s.id === 'fin' ? easeOut((lt - 0.5 - j * 0.25) / 0.45) : 0;
    const el = $('tile-' + j); el.style.opacity = a; el.style.transform = `translateY(${(1 - a) * 24}px)`;
  });
  $('recap-h').style.opacity = s.id === 'fin' ? easeOut((lt - 0.2) / 0.45) : 0;
}
window.render = render;
