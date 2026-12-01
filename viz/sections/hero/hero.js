var heroMarks = [];
var heroLayout = null;
var heroScrubKey = "";
var heroWidthCached = 0;
var heroVisualT = 0;
var heroTargetT = 0;
var heroAnimRaf = 0;
var heroAnimTs = 0;
var heroAnimFrom = 0;
var heroAnimTo = 0;
var heroAnimDur = 0;
var heroAnimTimer = 0;
var heroFaceTimer = 0;
var heroMorphing = false;
// True until the first scroll-sync after render - reload mid-dove snaps, no flight.
var heroCold = true;
var heroCountReveal = 0;
var heroCountRaf = 0;
var heroCountTs = 0;
var heroChartH0 = 0;
var heroChartH1 = 0;
// Canvas flight duration - feel, not a per-frame DOM cost.
var HERO_MORPH_MS = 1350;
// Equal rows, then one played scale (not scrubbed), then the dove.
// Cuts are fractions of the sticky travel, not of the track.
var HERO_FAME_START = 0.3;
var HERO_MORPH_PROGRESS = 0.535;
var HERO_TRACK_VH = 530;
// Smallest face still reads as a portrait. Side length is the square root of views,
// so the area of the portrait tracks the count.
var HERO_FAME_MIN = 0.34;
// Flat-top regular hex bbox: width:height = 2:√3 (same as Fig. 3 / hex.js).
var HERO_HEX_ASPECT = Math.sqrt(3) / 2;
function heroReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function heroViewportH() {
  return window.innerHeight || 800;
}

function heroClamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function heroLerp(a, b, t) {
  return a + (b - a) * t;
}

function heroSmooth(t) {
  t = heroClamp01(t);
  return t * t * (3 - 2 * t);
}

function heroClearRunway(section) {
  var track = document.getElementById("hero-track");
  var chart = document.getElementById("hero-chart");
  if (track) track.style.height = "";
  if (chart) chart.style.height = "";
  if (section) section.style.height = "";
  heroChartH0 = 0;
  heroChartH1 = 0;
}

function heroCloseTip() {
  if (typeof deactivate === "function") deactivate(null);
  else {
    var tipEl = document.getElementById("tip");
    if (tipEl) tipEl.hidden = true;
  }
}

// 0 = sticky just engaged; 1 = about to release.
function heroTrackProgress() {
  var track = document.getElementById("hero-track");
  var pin = document.getElementById("hero-pin");
  if (!track || !pin) return 0;
  var range = track.offsetHeight - pin.offsetHeight;
  if (range <= 1) return 0;
  var passed = Math.min(range, Math.max(0, -track.getBoundingClientRect().top));
  return heroClamp01(passed / range);
}

function heroApplyChartHeight(t, animate) {
  var chart = document.getElementById("hero-chart");
  if (!chart || !heroChartH0 || !heroChartH1) return;
  var h = Math.round(heroLerp(heroChartH0, heroChartH1, heroClamp01(t)));
  if (!animate) {
    var prev = chart.style.transition;
    chart.style.transition = "none";
    chart.style.height = h + "px";
    void chart.offsetHeight;
    chart.style.transition = prev || "";
    return;
  }
  chart.style.height = h + "px";
}

// Measure chart heights for wall (0) and dove (1) under current width.
function heroMeasureChartHeights() {
  var chart = document.getElementById("hero-chart");
  var board = document.getElementById("hero-board");
  if (!chart || !board || !heroLayout) {
    heroChartH0 = 0;
    heroChartH1 = 0;
    return;
  }
  var prevBoard = board.style.height;
  var prevChart = chart.style.height;
  var prevTransition = chart.style.transition;
  chart.style.transition = "none";

  board.style.height = heroLayout.gridH + "px";
  chart.style.height = "auto";
  heroChartH0 = Math.round(chart.getBoundingClientRect().height);

  board.style.height = heroLayout.cloudH + "px";
  chart.style.height = "auto";
  heroChartH1 = Math.round(chart.getBoundingClientRect().height);

  board.style.height = prevBoard || heroLayout.gridH + "px";
  chart.style.height = prevChart || "";
  void chart.offsetHeight;
  chart.style.transition = prevTransition || "";
}

function heroApplyRunway(section) {
  var track = document.getElementById("hero-track");
  var chart = document.getElementById("hero-chart");
  if (heroReduced() || heroMode() === "wall") {
    heroClearRunway(section);
    return;
  }
  if (track) track.style.height = HERO_TRACK_VH + "vh";
  heroMeasureChartHeights();
  heroApplyChartHeight(heroVisualT, false);
  if (chart) {
    chart.style.setProperty("--hero-morph-ms", HERO_MORPH_MS + "ms");
  }
}

// Room for chart inside sticky pin above the intro copy.
function heroPinBudgetH() {
  var vh = heroViewportH();
  var pin = document.getElementById("hero-pin");
  var intro = pin ? pin.querySelector(".intro") : null;
  var introH = intro ? intro.offsetHeight + 28 : 120;
  // Sticky `top` inset - air above Fig. 1 when pinned, not extra flow gap.
  var inset = pin ? (parseFloat(getComputedStyle(pin).top) || 0) : 0;
  return Math.max(180, vh - introH - inset - 12);
}

function heroCloudMaxH(narrow) {
  var budget = heroPinBudgetH();
  var vh = heroViewportH();
  if (narrow) return Math.min(budget, vh * 0.56);
  return Math.min(budget, Math.max(260, vh * 0.55));
}

function heroStopCountReveal() {
  if (heroCountRaf) {
    cancelAnimationFrame(heroCountRaf);
    heroCountRaf = 0;
  }
  heroCountTs = 0;
}

function heroStopAnim() {
  if (heroAnimRaf) {
    cancelAnimationFrame(heroAnimRaf);
    heroAnimRaf = 0;
  }
  if (heroAnimTimer) {
    clearTimeout(heroAnimTimer);
    heroAnimTimer = 0;
  }
  if (heroFaceTimer) {
    clearTimeout(heroFaceTimer);
    heroFaceTimer = 0;
  }
  heroAnimTs = 0;
  heroMorphing = false;
  heroStopCountReveal();
  if (typeof heroCanvasTeardown === "function" && heroCanvasActive) heroCanvasTeardown();
  var board = document.getElementById("hero-board");
  if (board) {
    board.classList.remove("is-animating", "is-canvas-flight");
    board.style.removeProperty("--hero-morph-ms");
  }
}

function heroResetMotion() {
  heroStopAnim();
  heroVisualT = 0;
  heroTargetT = 0;
  heroCountReveal = 0;
  heroScrubKey = "";
  heroCold = true;
  heroFameOn = false;
  heroFameQuant = -1;
}

// Hard-cut to wall (0) or dove/hex (1). Used after relayout and on cold boot
// when scroll already sits past the morph latch (reload mid-dove).
function heroSnapPose(t) {
  t = t ? 1 : 0;
  heroStopAnim();
  heroVisualT = t;
  heroTargetT = t;
  heroApplyVisual();
  heroApplyChartHeight(t, false);
  heroPaintCountRide(t ? heroCountRideT(heroTrackProgress()) : 0);
  heroScrubKey = "";
}

function heroApplyVisual() {
  var mode = heroMode();
  if (mode === "hex") return heroHexApply(heroVisualT);
  if (mode === "dove") return heroDoveApply(heroVisualT);
}

function heroCountT() {
  return heroCountReveal;
}

// Caption rides up over the sticky stretch after the morph latch.
// Linear with scroll so the long second half of the track actually reads.
function heroCountRideT(progress) {
  var start = HERO_MORPH_PROGRESS;
  var span = Math.max(0.3, 1 - start);
  return heroClamp01((progress - start) / span);
}

function heroMountCountStack(board, n) {
  if (!board) return null;
  var stack = document.getElementById("hero-count-stack");
  if (stack && stack.parentElement) stack.remove();
  stack = document.createElement("div");
  stack.id = "hero-count-stack";
  stack.className = "hero-count-stack";
  stack.setAttribute("aria-hidden", "true");
  var lines = typeof heroCountLines === "function" ? heroCountLines(n) : [heroCountLabel(n)];
  for (var i = 0; i < lines.length; i++) {
    var line = document.createElement("p");
    line.className = "hero-count";
    if (i === 0) line.id = "hero-count";
    line.textContent = lines[i];
    stack.appendChild(line);
  }
  board.appendChild(stack);
  return stack;
}

function heroPaintCountRide(t) {
  var stack = document.getElementById("hero-count-stack");
  if (!stack || stack.hidden) return;
  t = heroClamp01(t == null ? 0 : t);
  heroCountReveal = t;
  var board = document.getElementById("hero-board");
  var boardH = board ? board.clientHeight : 0;
  // Enter from below the chart; leave by flying out past the top - same ease both ways.
  var travelIn = Math.max(200, boardH * 0.58);
  var travelOut = Math.max(140, boardH * 0.36);
  var restT = 0.46;
  var y;
  if (t <= restT) {
    y = (1 - heroSmooth(t / restT)) * travelIn;
  } else {
    y = -heroSmooth((t - restT) / (1 - restT)) * travelOut;
  }
  stack.style.transform = "translate3d(-50%, " + y.toFixed(1) + "px, 0)";

  var frames = stack.querySelectorAll(".hero-count");
  var n = frames.length || 1;
  // Mirror stagger: same slot and fade length in and out.
  var inSlot = 0.38 / n;
  var fadeSpan = Math.max(0.09, inSlot * 0.95);
  var outStart = restT;
  var outSlot = inSlot;
  var edge = Math.max(18, boardH * 0.035);

  for (var i = 0; i < frames.length; i++) {
    var fadeIn = heroSmooth(heroClamp01((t - i * inSlot) / fadeSpan));
    var fadeOut = heroSmooth(heroClamp01((t - (outStart + i * outSlot)) / fadeSpan));
    var opacity = fadeIn * (1 - fadeOut);
    frames[i].style.opacity = opacity.toFixed(3);
    // From below the edge on the way in; past the top edge on the way out.
    var enterY = (1 - fadeIn) * edge;
    var exitY = fadeOut * -edge;
    frames[i].style.transform = "translate3d(0, " + (enterY + exitY).toFixed(1) + "px, 0)";
  }
}

function heroWantDove() {
  var progress = heroTrackProgress();
  // First ~60% of sticky distance: wall stays for browsing/clicks.
  // Small hysteresis so reverse needs a clear scroll back.
  if (heroTargetT >= 0.5) return progress >= HERO_MORPH_PROGRESS - 0.04;
  return progress >= HERO_MORPH_PROGRESS;
}

function heroAnimTick(ts) {
  heroAnimRaf = 0;
  if (!heroAnimTs) heroAnimTs = ts;
  // Wall-clock progress: dropped frames skip ahead instead of stretching the morph.
  var u = heroAnimDur > 0 ? heroClamp01((ts - heroAnimTs) / heroAnimDur) : 1;
  heroVisualT = heroLerp(heroAnimFrom, heroAnimTo, u);
  heroMorphing = u < 1;
  if (heroCanvasActive && typeof heroCanvasPaint === "function") heroCanvasPaint(heroVisualT);
  else heroApplyVisual();
  if (u < 1) {
    heroAnimRaf = requestAnimationFrame(heroAnimTick);
    return;
  }
  heroFinishMorph();
}

function heroFinishMorph() {
  heroVisualT = heroTargetT;
  heroAnimTs = 0;
  heroMorphing = false;
  if (heroFaceTimer) {
    clearTimeout(heroFaceTimer);
    heroFaceTimer = 0;
  }
  var wasCanvas = !!heroCanvasActive;
  var board = document.getElementById("hero-board");
  if (board) {
    board.classList.remove("is-animating");
    board.style.removeProperty("--hero-morph-ms");
  }
  if (wasCanvas && typeof heroCanvasPaint === "function") {
    // Final canvas frame covers the board while DOM pose is written underneath
    // (marks still visibility:hidden via is-canvas-flight).
    heroCanvasPaint(heroVisualT);
    heroApplyVisual();
    if (typeof heroCanvasTeardown === "function") heroCanvasTeardown();
    // Re-apply once marks are visible again so face/tile classes match rest state.
    heroApplyVisual();
  } else {
    if (board) board.classList.remove("is-canvas-flight");
    heroApplyVisual();
  }
  heroApplyChartHeight(heroVisualT, false);
  heroPaintCountRide(heroCountRideT(heroTrackProgress()));
}

function heroMarkTransform(t, index) {
  var point = heroLayout.points[index];
  var cell = heroLayout.cell;
  var tile = heroLayout.tile;
  var tileH = tile * HERO_HEX_ASPECT;
  var w = heroLerp(cell, tile, t);
  var h = heroLerp(cell, tileH, t);
  var cx = heroLerp(point.x0, point.x1, t);
  var cy = heroLerp(point.y0, point.y1, t);
  return (
    "translate3d(" + (cx - cell / 2).toFixed(2) + "px," + (cy - cell / 2).toFixed(2) + "px,0) scale(" +
    (w / cell).toFixed(4) + "," + (h / cell).toFixed(4) + ")"
  );
}

// Shared paint: board CSS vars + mark transforms.
// opts.heightT overrides board height lerp (defaults to t).
function heroPaintMorph(t, faceT, tileT, silT, opts) {
  if (!heroLayout || !heroMarks.length) return;
  opts = opts || {};
  var board = document.getElementById("hero-board");
  var faceOpacity = 1 - faceT;
  // Board height follows the morph; .hero-chart height transitions in lockstep
  // so the intro under the chart rides up without a jump.
  var heightT = opts.heightT != null ? opts.heightT : t;
  var boardH = Math.round(heroLerp(heroLayout.gridH, heroLayout.cloudH, heightT));

  if (board) {
    if (heroLayout._hPx !== boardH) {
      heroLayout._hPx = boardH;
      board.style.height = boardH + "px";
    }
    board.style.setProperty("--hero-face", faceOpacity.toFixed(3));
    board.style.setProperty("--hero-tile", tileT.toFixed(3));
    if (silT != null) board.style.setProperty("--hero-sil", (silT * 0.28).toFixed(3));
    board.classList.toggle("is-animating", !!heroMorphing || !!opts.animating);
    board.classList.toggle("is-faces-off", faceOpacity <= 0.04);
    board.classList.toggle("is-tiles-on", tileT >= 0.03);
  }

  for (var i = 0; i < heroMarks.length; i++) {
    heroMarks[i].el.style.transform = heroMarkTransform(t, i);
  }

}

function heroSetTargetT(next, section) {
  next = next ? 1 : 0;
  if (heroReduced()) {
    heroStopAnim();
    heroVisualT = next;
    heroTargetT = next;
    heroPaintCountRide(next ? 1 : 0);
    heroApplyVisual();
    heroApplyChartHeight(next, false);
    return;
  }
  if (heroMorphing) return;
  if (next === heroTargetT) return;
  heroTargetT = next;
  heroStopCountReveal();

  if (Math.abs(heroTargetT - heroVisualT) < 0.0005) {
    heroVisualT = heroTargetT;
    heroApplyVisual();
    heroApplyChartHeight(heroVisualT, false);
    return;
  }

  heroCloseTip();

  // One morph engine everywhere (see hero-canvas.js).
  if (typeof heroCanvasFlyTo === "function") {
    heroCanvasFlyTo(next);
    return;
  }

  heroAnimFrom = heroVisualT;
  heroAnimTo = heroTargetT;
  heroAnimDur = HERO_MORPH_MS * Math.max(0.08, Math.abs(heroAnimTo - heroAnimFrom));
  heroMorphing = true;
  heroAnimTs = 0;
  heroApplyChartHeight(heroAnimTo, true);
  heroAnimRaf = requestAnimationFrame(heroAnimTick);
}

var heroScrubbing = false;

function buildHeroScrub() {
  var host = document.getElementById("hero-scrub-marks");
  if (!host) return;
  var cuts = [0, HERO_FAME_START, HERO_MORPH_PROGRESS, 1];
  var key = cuts.join(",");
  if (host.dataset.cuts !== key) {
    host.dataset.cuts = key;
    host.replaceChildren();
    for (var i = 0; i < cuts.length; i++) {
      var mark = document.createElement("span");
      mark.className = "hero-scrub-mark";
      mark.style.left = (cuts[i] * 100).toFixed(2) + "%";
      host.appendChild(mark);
    }
  }
  var input = document.getElementById("hero-scrub-input");
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("pointerdown", function () { heroScrubbing = true; });
    input.addEventListener("input", onHeroScrubInput);
    input.addEventListener("change", onHeroScrubEnd);
    input.addEventListener("pointerup", onHeroScrubEnd);
    input.addEventListener("keyup", onHeroScrubEnd);
  }
}

function heroScrollToProgress(p) {
  var track = document.getElementById("hero-track");
  var pin = document.getElementById("hero-pin");
  if (!track || !pin) return;
  p = heroClamp01(p);
  var range = track.offsetHeight - pin.offsetHeight;
  if (range <= 1) return;
  var wantTop = -p * range;
  var dy = track.getBoundingClientRect().top - wantTop;
  if (Math.abs(dy) > 0.5) window.scrollBy(0, dy);
  if (typeof syncSectionFade === "function") syncSectionFade();
  syncHero();
}

function onHeroScrubInput() {
  var input = document.getElementById("hero-scrub-input");
  var scrub = document.getElementById("hero-scrub");
  if (!input) return;
  heroScrubbing = true;
  if (scrub) scrub.classList.add("is-scrubbing");
  var p = heroClamp01(Number(input.value) / 1000);
  if (scrub) scrub.style.setProperty("--hero-t", (p * 100).toFixed(2) + "%");
  heroScrollToProgress(p);
}

function onHeroScrubEnd() {
  var scrub = document.getElementById("hero-scrub");
  heroScrubbing = false;
  if (scrub) scrub.classList.remove("is-scrubbing");
  paintHeroScrub();
}

function paintHeroScrub(p) {
  var scrub = document.getElementById("hero-scrub");
  var input = document.getElementById("hero-scrub-input");
  if (!scrub) return;
  if (p == null) p = heroTrackProgress();
  p = heroClamp01(p);
  scrub.style.setProperty("--hero-t", (p * 100).toFixed(2) + "%");
  if (input && !heroScrubbing) input.value = String(Math.round(p * 1000));
}

var heroFameQuant = -1;
var heroFameOn = false;

function heroEnsureFame() {
  if (!heroMarks.length || heroMarks[0].fame != null) return;
  heroFameQuant = -1;
  var max = 0;
  for (var i = 0; i < heroMarks.length; i++) {
    var views = heroMarks[i].views || 0;
    if (views > max) max = views;
  }
  if (!(max > 0)) {
    for (var z = 0; z < heroMarks.length; z++) heroMarks[z].fame = 1;
    return;
  }
  for (var j = 0; j < heroMarks.length; j++) {
    var count = heroMarks[j].views || 0;
    var t = count > 0 ? Math.sqrt(count / max) : 0;
    if (t > 1) t = 1;
    heroMarks[j].fame = HERO_FAME_MIN + (1 - HERO_FAME_MIN) * t;
  }
}

var heroFameLive = 0;

function heroFameLatched(progress) {
  if (heroFameOn) return progress >= HERO_FAME_START - 0.035;
  return progress >= HERO_FAME_START;
}

// Crossing the step plays the scale once. Scroll does not scrub the sizes,
// so the portraits stay the real images: clickable and at full resolution.
function heroPaintFame(progress, snap) {
  heroEnsureFame();
  progress = heroClamp01(progress == null ? 0 : progress);
  var want = heroFameLatched(progress);
  heroFameLive = want ? 1 : 0;
  var quant = want ? 1 : 0;
  if (want === heroFameOn && quant === heroFameQuant) return;
  heroFameOn = want;
  heroFameQuant = quant;
  var board = document.getElementById("hero-board");
  var instant = !!snap || heroReduced() || heroVisualT > 0.02;
  if (board) {
    if (instant) {
      board.classList.remove("is-fame-anim");
      void board.offsetHeight;
    } else {
      board.classList.add("is-fame-anim");
    }
  }
  for (var i = 0; i < heroMarks.length; i++) {
    var mark = heroMarks[i];
    var target = !want || mark.fame == null ? 1 : mark.fame;
    var next = target.toFixed(4);
    if (mark._fameCss === next) continue;
    mark._fameCss = next;
    mark.el.style.setProperty("--fame", next);
  }
}

function heroStickyStepPx() {
  var probe = document.querySelector(".ages-step");
  if (probe && probe.offsetHeight > 40) return probe.offsetHeight;
  var phone = document.documentElement.getAttribute("data-display") === "phone";
  return Math.max(phone ? 320 : 400, heroViewportH() * (phone ? 0.85 : 1));
}

// Fig. 6 gives a card one sticky step plus the early rise from the beat before.
// The old window (fame latch → dove) was shorter, so this slip crossed too fast.
function heroFameSlipSpan() {
  var track = document.getElementById("hero-track");
  var pin = document.getElementById("hero-pin");
  var range = track && pin ? track.offsetHeight - pin.offsetHeight : 0;
  var park = typeof AGE_PARK === "number" ? AGE_PARK : 0.28;
  var life = heroStickyStepPx() / Math.max(0.2, 1 - park);
  if (!(range > 1)) return HERO_MORPH_PROGRESS - HERO_FAME_START;
  var span = life / range;
  var maxSpan = HERO_MORPH_PROGRESS - 0.08;
  return span > maxSpan ? maxSpan : span;
}

function heroPaintFameSlip(progress) {
  var host = document.getElementById("hero-slips");
  if (!host) return;
  var slip = host.querySelector(".chronicle-slip");
  if (!slip) return;
  if (heroReduced() || heroMode() === "wall") {
    slip.style.opacity = "0";
    return;
  }
  var span = heroFameSlipSpan();
  var start = HERO_MORPH_PROGRESS - span;
  var local = span > 0 ? (progress - start) / span : 0;
  var travel = Math.max(160, host.clientHeight || 0);
  var shift;
  var opacity;
  if (local < 0) {
    shift = travel;
    opacity = 0;
  } else if (local > 1) {
    shift = -travel;
    opacity = 0;
  } else if (typeof ageCardShift === "function" && typeof ageCardOpacity === "function") {
    shift = ageCardShift(local, travel);
    opacity = ageCardOpacity(local);
  } else {
    shift = 0;
    opacity = 1;
  }
  slip.style.transform = "translate(-50%, -50%) translateY(" + shift.toFixed(2) + "px)";
  slip.style.opacity = opacity.toFixed(3);
  var live = opacity > 0.15 && local >= 0 && local <= 1;
  slip.classList.toggle("is-live", live);
  if (live) slip.removeAttribute("aria-hidden");
  else slip.setAttribute("aria-hidden", "true");
  var fameNote = slip.querySelector(".fn-ref");
  if (fameNote) fameNote.tabIndex = live ? 0 : -1;
}

function heroDriveFromScroll(section) {
  var progress = heroTrackProgress();
  buildHeroScrub();
  paintHeroScrub(progress);
  heroPaintFame(progress, heroCold || heroReduced());
  heroPaintFameSlip(progress);
  // Caption tracks scroll even while the dove morph is in flight.
  heroPaintCountRide(heroCountRideT(progress));
  if (heroMorphing) return;
  var want = heroWantDove();
  // Reload (or late layout) while the dove is already on screen: snap.
  // Replaying wall→dove left absolute marks unpositioned at (0,0) for a spell -
  // Mandela is last in DOM and sat on top of the stack.
  if (heroCold) {
    heroCold = false;
    if (want) {
      heroSnapPose(1);
      return;
    }
  }
  var key = (want ? "1" : "0") + ":" + heroVisualT.toFixed(3);
  heroSetTargetT(want ? 1 : 0, section);
  if (heroMorphing) return;
  if (key === heroScrubKey) return;
  heroScrubKey = key;
  heroApplyVisual();
}

function heroNeedsLayout() {
  var stage = document.getElementById("hero");
  var width = stage ? stage.clientWidth : 0;
  if (!width) return false;
  if (width === heroWidthCached && heroLayout) return false;
  heroWidthCached = width;
  return true;
}

function heroColumns(width) {
  if (width <= 520) return 10;
  if (width <= 900) return 10;
  // Prefer fewer, larger portraits on laptop; fitGrid may add cols if tall.
  return 12;
}

// Keep marks spanning the full stage width. On wide screens, if the wall is
// taller than the sticky budget, add columns (smaller cells) instead of
// shrinking the cell alone (that left empty side gutters). On narrow, keep
// the base column count so portraits stay large. Caps stay modest so we do
// not collapse back to a dense postage-stamp grid.
function heroFitGrid(width, gap, count, budgetH) {
  var cols = heroColumns(width);
  var maxCols = width <= 520
    ? cols
    : Math.min(count, width <= 900 ? 14 : 16);
  var cell;
  var rows;
  var gridH;
  do {
    cell = (width - gap * (cols - 1)) / cols;
    rows = Math.ceil(count / cols);
    gridH = rows * cell + gap * (rows - 1);
    if (gridH <= budgetH || cols >= maxCols) break;
    cols += 1;
  } while (true);
  return { cols: cols, cell: cell, rows: rows, gridH: gridH };
}

function heroMode() {
  return "dove";
}

function renderHero() {
  var mode = heroMode();
  document.documentElement.setAttribute("data-hero-mode", mode);
  if (mode === "wall") return heroWallRender();
  if (mode === "hex") return heroHexRender();
  return heroDoveRender();
}

function layoutHero(force) {
  var mode = heroMode();
  if (mode === "wall") {
    heroWidthCached = 0;
    heroResetMotion();
    return heroWallLayout();
  }
  if (!force && !heroNeedsLayout() && heroLayout) return;
  if (mode === "hex") return heroHexLayout();
  return heroDoveLayout();
}

function syncHero() {
  var mode = heroMode();
  if (mode === "wall") return heroWallSync();
  if (mode === "hex") return heroHexSync();
  return heroDoveSync();
}
