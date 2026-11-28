'use strict';
/* Jack-o'-Lantern Studio — virtual pumpkin carving.
   Vanilla JS, no dependencies. See .kiro/specs/jack-o-lantern-studio/ for
   requirements, design, and tasks. */

const W = 640;
const H = 640;
const CX = 320;      // pumpkin centre x
const CY = 335;      // pumpkin centre y
const RX = 235;      // pumpkin body radius x
const RY = 225;      // pumpkin body radius y
const CANDLE = { x: 320, y: 365 }; // candle position (glow centre)
const SAVE_KEY = 'jols-skin-v1';
const UNDO_CAP = 20;

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const sctx = stage.getContext('2d');

// ---- offscreen layers -------------------------------------------------
function makeCanvas() {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  return c;
}
const glowLayer = makeCanvas();
const skinLayer = makeCanvas();
const skinPristine = makeCanvas();

function drawPumpkinSkin(ctx) {
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  // body
  const body = ctx.createRadialGradient(CX - 70, CY - 80, 40, CX, CY, 260);
  body.addColorStop(0, '#ffb347');
  body.addColorStop(0.45, '#f07f13');
  body.addColorStop(0.8, '#d95f00');
  body.addColorStop(1, '#a83e00');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(CX, CY, RX, RY, 0, 0, Math.PI * 2);
  ctx.fill();
  // ribs
  ctx.strokeStyle = 'rgba(122, 44, 0, 0.38)';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const off = i * 52;
    const pinch = 1 - Math.abs(i) * 0.16;
    ctx.beginPath();
    ctx.moveTo(CX + off * 0.32, CY - RY + 14);
    ctx.bezierCurveTo(
      CX + off * pinch, CY - RY * 0.45,
      CX + off * pinch, CY + RY * 0.45,
      CX + off * 0.32, CY + RY - 14
    );
    ctx.stroke();
  }
  // centre rib shading
  ctx.strokeStyle = 'rgba(122, 44, 0, 0.22)';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(CX, CY - RY + 10);
  ctx.bezierCurveTo(CX - 8, CY - 60, CX - 8, CY + 60, CX, CY + RY - 10);
  ctx.stroke();
  // bottom shading
  const shade = ctx.createRadialGradient(CX, CY + 150, 20, CX, CY + 150, 220);
  shade.addColorStop(0, 'rgba(90, 25, 0, 0.35)');
  shade.addColorStop(1, 'rgba(90, 25, 0, 0)');
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.ellipse(CX, CY, RX, RY, 0, 0, Math.PI * 2);
  ctx.fill();
  // top-left highlight
  const hi = ctx.createRadialGradient(CX - 110, CY - 120, 8, CX - 110, CY - 120, 150);
  hi.addColorStop(0, 'rgba(255, 235, 190, 0.5)');
  hi.addColorStop(1, 'rgba(255, 235, 190, 0)');
  ctx.fillStyle = hi;
  ctx.beginPath();
  ctx.ellipse(CX, CY, RX, RY, 0, 0, Math.PI * 2);
  ctx.fill();
  // speckles
  ctx.fillStyle = 'rgba(120, 45, 0, 0.10)';
  for (let i = 0; i < 260; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random());
    const x = CX + Math.cos(a) * r * RX * 0.94;
    const y = CY + Math.sin(a) * r * RY * 0.94;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}

function drawGlowLayer(ctx, flicker) {
  ctx.clearRect(0, 0, W, H);
  const g = ctx.createRadialGradient(CANDLE.x, CANDLE.y, 10, CANDLE.x, CANDLE.y, 300);
  g.addColorStop(0, `rgba(255, 236, 160, ${0.98 * flicker})`);
  g.addColorStop(0.35, `rgba(255, 190, 80, ${0.85 * flicker})`);
  g.addColorStop(0.7, `rgba(255, 120, 20, ${0.45 * flicker})`);
  g.addColorStop(1, 'rgba(255, 110, 10, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // flame
  ctx.fillStyle = `rgba(255, 246, 200, ${0.95 * flicker})`;
  ctx.beginPath();
  ctx.ellipse(CANDLE.x, CANDLE.y - 6, 13, 22, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawStem(ctx) {
  // stem
  const grad = ctx.createLinearGradient(296, 40, 344, 130);
  grad.addColorStop(0, '#6b8f3e');
  grad.addColorStop(0.5, '#4a6b23');
  grad.addColorStop(1, '#33511a');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(298, 132);
  ctx.quadraticCurveTo(304, 74, 312, 56);
  ctx.lineTo(336, 52);
  ctx.quadraticCurveTo(340, 92, 344, 128);
  ctx.closePath();
  ctx.fill();
  // curly vine
  ctx.strokeStyle = '#5d8a35';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(338, 66);
  ctx.bezierCurveTo(372, 44, 396, 66, 384, 92);
  ctx.bezierCurveTo(376, 108, 360, 102, 362, 90);
  ctx.stroke();
}

function pumpkinPath(ctx) {
  ctx.beginPath();
  ctx.ellipse(CX, CY, RX, RY, 0, 0, Math.PI * 2);
}

function inPumpkin(x, y) {
  const dx = (x - CX) / RX;
  const dy = (y - CY) / RY;
  return dx * dx + dy * dy <= 1;
}

// ---- composition ------------------------------------------------------
let candleOn = true;
let night = true;

function compose(ctx, size, flicker) {
  const scale = size / W;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.scale(scale, scale);
  // outer halo (only when lit)
  if (candleOn) {
    const halo = ctx.createRadialGradient(CANDLE.x, CANDLE.y, 60, CANDLE.x, CANDLE.y, 330);
    halo.addColorStop(0, `rgba(255, 150, 40, ${0.20 * flicker})`);
    halo.addColorStop(1, 'rgba(255, 150, 40, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);
  }
  // glow + skin clipped to the pumpkin silhouette
  ctx.save();
  pumpkinPath(ctx);
  ctx.clip();
  if (candleOn) ctx.drawImage(glowLayer, 0, 0);
  ctx.drawImage(skinLayer, 0, 0);
  ctx.restore();
  drawStem(ctx);
  ctx.restore();
}

function flickerAt(t) {
  return 0.86 + 0.08 * Math.sin(t * 0.013) + 0.06 * Math.sin(t * 0.029 + 1.7);
}

function loop(t) {
  const f = candleOn ? flickerAt(t || 0) : 1;
  drawGlowLayer(glowLayer.getContext('2d'), f);
  compose(sctx, W, f);
  requestAnimationFrame(loop);
}

// ---- carving helpers --------------------------------------------------
function skinCtx() { return skinLayer.getContext('2d'); }

function carvePoly(points) {
  const c = skinCtx();
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fill();
  c.restore();
}

function carveEllipse(cx, cy, rx, ry, rot) {
  const c = skinCtx();
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.beginPath();
  c.ellipse(cx, cy, rx, ry, rot || 0, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

function carveArc(cx, cy, r, a0, a1, width) {
  const c = skinCtx();
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(cx, cy, r, a0, a1);
  c.stroke();
  c.restore();
}

function restorePoly(points) {
  const c = skinCtx();
  c.save();
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.clip();
  c.drawImage(skinPristine, 0, 0);
  c.restore();
}

function restoreEllipse(cx, cy, rx, ry) {
  const c = skinCtx();
  c.save();
  c.beginPath();
  c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  c.clip();
  c.drawImage(skinPristine, 0, 0);
  c.restore();
}

function restoreAt(x, y, r) {
  const c = skinCtx();
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.clip();
  c.drawImage(skinPristine, 0, 0);
  c.restore();
}

// ---- stencils ----------------------------------------------------------
const STENCILS = {
  classic: {
    label: 'Classic',
    carve() {
      carvePoly([[232, 296], [262, 232], [292, 296]]);
      carvePoly([[348, 296], [378, 232], [408, 296]]);
      carvePoly([[306, 332], [320, 306], [334, 332]]);
      carvePoly([[218, 392], [258, 378], [298, 398], [320, 382], [342, 398], [382, 378], [422, 392], [410, 436], [380, 424], [350, 440], [320, 426], [290, 440], [260, 424], [230, 436]]);
    },
  },
  spooky: {
    label: 'Spooky',
    carve() {
      carvePoly([[212, 252], [296, 282], [288, 318], [222, 294]]);
      carvePoly([[428, 252], [344, 282], [352, 318], [418, 294]]);
      carveEllipse(320, 424, 62, 46, 0);
      carvePoly([[296, 448], [308, 488], [320, 448]]);
      carvePoly([[320, 448], [332, 488], [344, 448]]);
    },
  },
  happy: {
    label: 'Happy',
    carve() {
      // crescent eyes: carve ellipse, restore offset ellipse on top
      carveEllipse(258, 272, 34, 26, 0);
      restoreEllipse(258, 258, 34, 26);
      carveEllipse(382, 272, 34, 26, 0);
      restoreEllipse(382, 258, 34, 26);
      carveArc(320, 372, 72, Math.PI * 0.15, Math.PI * 0.85, 24);
    },
  },
  cat: {
    label: 'Cat',
    carve() {
      carveEllipse(258, 272, 12, 30, 0);
      carveEllipse(382, 272, 12, 30, 0);
      carvePoly([[306, 318], [334, 318], [320, 338]]);
      carveArc(294, 352, 20, Math.PI * 0.1, Math.PI * 0.9, 12);
      carveArc(346, 352, 20, Math.PI * 0.1, Math.PI * 0.9, 12);
    },
  },
  ghost: {
    label: 'Ghost',
    carve() {
      carveEllipse(258, 272, 26, 26, 0);
      carveEllipse(382, 272, 26, 26, 0);
      carveEllipse(320, 402, 30, 42, 0);
    },
  },
  vampire: {
    label: 'Vampire',
    carve() {
      carvePoly([[228, 250], [292, 250], [260, 308]]);
      carvePoly([[412, 250], [348, 250], [380, 308]]);
      carvePoly([[216, 396], [424, 396], [408, 436], [320, 452], [232, 436]]);
      restorePoly([[292, 396], [306, 434], [320, 396]]);
      restorePoly([[320, 396], [334, 434], [348, 396]]);
    },
  },
};

const STAMPS = {
  eye: (x, y) => carvePoly([[x - 26, y + 14], [x, y - 22], [x + 26, y + 14]]),
  nose: (x, y) => carvePoly([[x - 14, y - 12], [x + 14, y - 12], [x, y + 14]]),
  mouth: (x, y) => carvePoly([[x - 34, y], [x - 17, y - 12], [x, y], [x + 17, y - 12], [x + 34, y], [x + 28, y + 14], [x + 14, y + 6], [x, y + 16], [x - 14, y + 6], [x - 28, y + 14]]),
};

// ---- state + history ---------------------------------------------------
const undoStack = [];
let tool = 'carve';
let stamp = 'eye';
let brush = 28;
let saveTimer = null;

function pushUndo() {
  undoStack.push(skinLayer.toDataURL('image/png'));
  if (undoStack.length > UNDO_CAP) undoStack.shift();
}

function undo() {
  const url = undoStack.pop();
  if (!url) { setCaption('Nothing to undo — the pumpkin is already fresh.'); return; }
  const img = new Image();
  img.onload = () => {
    const c = skinCtx();
    c.save();
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, W, H);
    c.drawImage(img, 0, 0);
    c.restore();
    scheduleSave();
  };
  img.src = url;
  setCaption('Undone. The pumpkin forgives you.');
}

function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(SAVE_KEY, skinLayer.toDataURL('image/png')); } catch (e) { /* private mode etc. */ }
  }, 400);
}

function resetPumpkin(clearSaved) {
  const c = skinCtx();
  c.save();
  c.globalCompositeOperation = 'source-over';
  c.clearRect(0, 0, W, H);
  c.drawImage(skinPristine, 0, 0);
  c.restore();
  undoStack.length = 0;
  if (clearSaved) {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  } else {
    scheduleSave();
  }
}

function applyStencil(name) {
  const s = STENCILS[name];
  if (!s) return;
  pushUndo();
  resetPumpkin(false);
  s.carve();
  scheduleSave();
  setCaption(`${s.label} face summoned! Light the candle to see it glow.`);
}

function randomFace() {
  const names = Object.keys(STENCILS);
  const name = names[Math.floor(Math.random() * names.length)];
  applyStencil(name);
  setCaption(`The spirits chose ${STENCILS[name].label}. Spooky!`);
}

// ---- pointer carving ---------------------------------------------------
let drawing = false;
let lastX = 0;
let lastY = 0;

function pointerPos(e) {
  const rect = stage.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (W / rect.width),
    y: (e.clientY - rect.top) * (H / rect.height),
  };
}

function carveStroke(x0, y0, x1, y1) {
  const c = skinCtx();
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.strokeStyle = 'rgba(0,0,0,1)';
  c.lineWidth = brush;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(x0, y0);
  c.lineTo(x1, y1);
  c.stroke();
  c.restore();
}

function restoreStroke(x0, y0, x1, y1) {
  const dist = Math.hypot(x1 - x0, y1 - y0);
  const steps = Math.max(1, Math.ceil(dist / (brush / 3)));
  for (let i = 0; i <= steps; i++) {
    restoreAt(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, brush / 2);
  }
}

stage.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const p = pointerPos(e);
  if (!inPumpkin(p.x, p.y)) return;
  if (tool === 'stamp') {
    pushUndo();
    STAMPS[stamp](Math.round(p.x), Math.round(p.y));
    scheduleSave();
    return;
  }
  pushUndo();
  drawing = true;
  lastX = p.x; lastY = p.y;
  if (tool === 'carve') carveStroke(p.x, p.y, p.x + 0.1, p.y + 0.1);
  else restoreAt(p.x, p.y, brush / 2);
  stage.setPointerCapture(e.pointerId);
});

stage.addEventListener('pointermove', (e) => {
  if (!drawing) return;
  const p = pointerPos(e);
  if (tool === 'carve') carveStroke(lastX, lastY, p.x, p.y);
  else restoreStroke(lastX, lastY, p.x, p.y);
  lastX = p.x; lastY = p.y;
});

function endStroke() {
  if (drawing) { drawing = false; scheduleSave(); }
}
stage.addEventListener('pointerup', endStroke);
stage.addEventListener('pointercancel', endStroke);
stage.addEventListener('pointerleave', endStroke);
stage.addEventListener('contextmenu', (e) => e.preventDefault());

// ---- UI wiring ---------------------------------------------------------
function setCaption(text) { $('caption').textContent = text; }

function setTool(t) {
  tool = t;
  $('toolCarve').classList.toggle('active', t === 'carve');
  $('toolRestore').classList.toggle('active', t === 'restore');
  $('toolStamp').classList.toggle('active', t === 'stamp');
  $('stampRow').classList.toggle('hidden', t !== 'stamp');
}
$('toolCarve').addEventListener('click', () => setTool('carve'));
$('toolRestore').addEventListener('click', () => setTool('restore'));
$('toolStamp').addEventListener('click', () => setTool('stamp'));

function setStamp(s) {
  stamp = s;
  $('stampEye').classList.toggle('active', s === 'eye');
  $('stampNose').classList.toggle('active', s === 'nose');
  $('stampMouth').classList.toggle('active', s === 'mouth');
}
$('stampEye').addEventListener('click', () => setStamp('eye'));
$('stampNose').addEventListener('click', () => setStamp('nose'));
$('stampMouth').addEventListener('click', () => setStamp('mouth'));

$('brushSize').addEventListener('input', (e) => {
  brush = parseInt(e.target.value, 10);
  $('brushVal').textContent = `${brush} px`;
});

document.querySelectorAll('#stencilGrid button').forEach((btn) => {
  btn.addEventListener('click', () => applyStencil(btn.getAttribute('data-stencil')));
});
$('btnRandom').addEventListener('click', randomFace);

$('btnCandle').addEventListener('click', () => {
  candleOn = !candleOn;
  $('btnCandle').classList.toggle('active', candleOn);
  $('btnCandle').setAttribute('aria-pressed', String(candleOn));
  $('btnCandle').textContent = candleOn ? 'Candle lit' : 'Candle out';
  setCaption(candleOn ? 'The candle flickers back to life.' : 'Darkness. The cuts are still there — relight to see the glow.');
});

$('btnNight').addEventListener('click', () => {
  night = !night;
  document.body.classList.toggle('night', night);
  document.body.classList.toggle('day', !night);
  $('btnNight').classList.toggle('active', night);
  $('btnNight').setAttribute('aria-pressed', String(night));
  $('btnNight').textContent = night ? 'Night' : 'Day';
});

$('btnUndo').addEventListener('click', undo);
$('btnNew').addEventListener('click', () => {
  pushUndo();
  resetPumpkin(true);
  setCaption('A fresh pumpkin awaits. Pick a stencil, or carve freehand.');
});

$('btnSave').addEventListener('click', () => {
  const out = document.createElement('canvas');
  out.width = 1024; out.height = 1024;
  const octx = out.getContext('2d');
  // scene background
  const bg = octx.createLinearGradient(0, 0, 0, 1024);
  if (night) {
    bg.addColorStop(0, '#241040');
    bg.addColorStop(1, '#0d0616');
  } else {
    bg.addColorStop(0, '#4a2560');
    bg.addColorStop(1, '#160a26');
  }
  octx.fillStyle = bg;
  octx.fillRect(0, 0, 1024, 1024);
  if (night) {
    octx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 40; i++) {
      octx.fillRect((i * 173) % 1024, (i * 311) % 420, 3, 3);
    }
  }
  const f = candleOn ? flickerAt(performance.now()) : 1;
  // centre the 640 composition with a margin
  octx.save();
  octx.translate(112, 112);
  octx.scale(800 / 640, 800 / 640);
  const tmp = document.createElement('canvas');
  tmp.width = W; tmp.height = H;
  compose(tmp.getContext('2d'), W, f);
  octx.drawImage(tmp, 0, 0);
  octx.restore();
  out.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'jack-o-lantern.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    setCaption('Saved! Your pumpkin is now a PNG — use it as your real carving template.');
  }, 'image/png');
});

document.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  const k = e.key.toLowerCase();
  if (k === 'u') undo();
  else if (k === 'r') randomFace();
  else if (k === 'c') $('btnCandle').click();
  else if (k === 'n') $('btnNight').click();
  else if (k === 's') $('btnSave').click();
});

// ---- init --------------------------------------------------------------
drawPumpkinSkin(skinPristine.getContext('2d'));
drawPumpkinSkin(skinCtx());
// restore saved pumpkin, if any
try {
  const saved = localStorage.getItem(SAVE_KEY);
  if (saved) {
    const img = new Image();
    img.onload = () => {
      const c = skinCtx();
      c.save();
      c.globalCompositeOperation = 'source-over';
      c.clearRect(0, 0, W, H);
      c.drawImage(img, 0, 0);
      c.restore();
      setCaption('Welcome back — your last pumpkin was restored.');
    };
    img.src = saved;
  }
} catch (e) { /* storage unavailable; start fresh */ }

requestAnimationFrame(loop);
