// Fig. 6 sticky: one age beeswarm, eight beats.
// Scroll: overview → middle ⅔ → under 35 → 85+ → posthumous → century → died21 → alive.

var AGE_DIM = "#c5c1b8";
var AGE_DIM_HOT = "#8f8b84";
var AGE_ORDER = ["age", "band", "young", "old", "posthumous", "century", "died21", "alive"];
var AGE_HOLD = 0.65;
var AGE_FADE = 0.85;

var ageDots = [];
var ageMeanEl = null;
var ageSvg = null;
var ageStep = "";
var ageMeanText = "";
var ageBlendKey = "";

function ageRgb(hex) {
  var n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

var AGE_FEMALE_RGB = ageRgb(FEMALE);
var AGE_MALE_RGB = ageRgb(MALE);
var AGE_FEMALE_HOT_RGB = ageRgb(FEMALE_HOT);
var AGE_MALE_HOT_RGB = ageRgb(MALE_HOT);
var AGE_DIM_RGB = ageRgb(AGE_DIM);
var AGE_DIM_HOT_RGB = ageRgb(AGE_DIM_HOT);

function agesStickyTop() {
  return document.documentElement.getAttribute("data-display") === "phone" ? 8 : 16;
}

function agesUseSticky() {
  return !!document.getElementById("ages-scrolly");
}

function isAgeMiddleTwoThirds(person) {
  if (!person || person.age == null) return false;
  var stats = ageStats();
  return person.age >= stats.pLow && person.age <= stats.pHigh;
}

function ageHot(step, person) {
  if (step === "age") return true;
  if (step === "band") return isAgeMiddleTwoThirds(person);
  if (step === "alive") return !!person.living;
  if (step === "posthumous") return typeof isPosthumous === "function" && isPosthumous(person);
  if (step === "century") return typeof isBorn19th === "function" && isBorn19th(person);
  if (step === "died21") return typeof isDied21st === "function" && isDied21st(person);
  if (step === "young") return typeof isAgeYoungExtreme === "function" && isAgeYoungExtreme(person);
  if (step === "old") return typeof isAgeOldExtreme === "function" && isAgeOldExtreme(person);
  return true;
}

function ageMarkLabel(step, person, hot) {
  if (step === "band" && typeof bandMarkAria === "function") return bandMarkAria(person, hot);
  if (step === "alive" && typeof aliveMarkAria === "function") return aliveMarkAria(person);
  if (step === "posthumous" && typeof posthumousMarkAria === "function") return posthumousMarkAria(person, hot);
  if (step === "century" && typeof centuryMarkAria === "function") return centuryMarkAria(person, hot);
  if (step === "died21" && typeof died21MarkAria === "function") return died21MarkAria(person, hot);
  if (step === "young" && typeof youngExtremeMarkAria === "function") return youngExtremeMarkAria(person, hot);
  if (step === "old" && typeof oldExtremeMarkAria === "function") return oldExtremeMarkAria(person, hot);
  return ageMarkAria(person);
}

function ageSmooth(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

function ageReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ageBlend(progress) {
  var n = AGE_ORDER.length;
  var x = Math.max(0, Math.min(0.9999, progress)) * n;
  var i = Math.floor(x);
  var local = x - i;
  if (ageReduced() || i >= n - 1 || local <= AGE_HOLD) {
    return { from: AGE_ORDER[i], to: AGE_ORDER[i], t: 1 };
  }
  var t = ageSmooth((local - AGE_HOLD) / (1 - AGE_HOLD));
  return { from: AGE_ORDER[i], to: AGE_ORDER[i + 1], t: t };
}

function ageTextOpacity(t) {
  // Dots fade across the whole gap. The line of text waits, then the old
  // question fades out before the next one fades in, so the two never overlap.
  if (t <= 0.58) return [1, 0];
  var u = ageSmooth((t - 0.58) / 0.42);
  if (u < 0.5) return [1 - u / 0.5, 0];
  return [0, (u - 0.5) / 0.5];
}

function agePortraitStep(step) {
  return step === "band" || step === "young" || step === "old"
    || step === "alive" || step === "posthumous" || step === "century" || step === "died21";
}

function ageLook(step, person) {
  var female = person.gender === "female";
  var on = ageHot(step, person);
  if (!on) {
    return {
      fill: AGE_DIM,
      fillRgb: AGE_DIM_RGB,
      hot: AGE_DIM_HOT,
      hotRgb: AGE_DIM_HOT_RGB,
      ring: 0,
      fade: AGE_FADE,
      portrait: 0
    };
  }
  return {
    fill: female ? FEMALE : MALE,
    fillRgb: female ? AGE_FEMALE_RGB : AGE_MALE_RGB,
    hot: female ? FEMALE_HOT : MALE_HOT,
    hotRgb: female ? AGE_FEMALE_HOT_RGB : AGE_MALE_HOT_RGB,
    ring: step === "age" ? 0 : 1,
    fade: 1,
    portrait: agePortraitStep(step) ? 1 : 0
  };
}

function ageMixHex(aHex, aRgb, bHex, bRgb, t) {
  if (t <= 0) return aHex;
  if (t >= 1) return bHex;
  var r = (aRgb[0] + (bRgb[0] - aRgb[0]) * t + 0.5) | 0;
  var g = (aRgb[1] + (bRgb[1] - aRgb[1]) * t + 0.5) | 0;
  var b = (aRgb[2] + (bRgb[2] - aRgb[2]) * t + 0.5) | 0;
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function agesScrollProgress() {
  var scrolly = document.getElementById("ages-scrolly");
  var pin = document.getElementById("ages-pin");
  if (!scrolly || !pin || !agesUseSticky()) return 0;
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var passed = Math.min(travel, Math.max(0, agesStickyTop() - scrolly.getBoundingClientRect().top));
  return travel > 0 ? passed / travel : 0;
}

function ageQuantile(sorted, p) {
  if (!sorted.length) return NaN;
  if (sorted.length === 1) return sorted[0];
  var h = (sorted.length - 1) * p;
  var i = Math.floor(h);
  var f = h - i;
  if (i >= sorted.length - 1) return sorted[sorted.length - 1];
  return sorted[i] * (1 - f) + sorted[i + 1] * f;
}

var AGE_STATS_CACHE = null;

function ageStats() {
  if (AGE_STATS_CACHE) return AGE_STATS_CACHE;
  var ages = PEOPLE_SEEN.map(function (person) { return person.age; }).sort(function (a, b) {
    return a - b;
  });
  var mean = ages.reduce(function (sum, age) { return sum + age; }, 0) / ages.length;
  // Middle two-thirds: leave 1/6 in each tail (≈16.7% and 83.3%).
  var pLow = ageQuantile(ages, 1 / 6);
  var pHigh = ageQuantile(ages, 5 / 6);
  var between = 0;
  for (var i = 0; i < ages.length; i++) {
    if (ages[i] >= pLow && ages[i] <= pHigh) between += 1;
  }
  AGE_STATS_CACHE = {
    mean: mean,
    meanText: (Math.round(mean * 10) / 10).toFixed(1),
    pLow: pLow,
    pHigh: pHigh,
    pLowText: (Math.round(pLow * 10) / 10).toFixed(1),
    pHighText: (Math.round(pHigh * 10) / 10).toFixed(1),
    between: between,
    n: ages.length
  };
  return AGE_STATS_CACHE;
}

function fillAgeLeads(stats) {
  var bandLeadEl = document.getElementById("band-lead");
  if (bandLeadEl) bandLeadEl.innerHTML = ageLead(stats);

  var aliveLeadEl = document.getElementById("alive-lead");
  if (aliveLeadEl) aliveLeadEl.innerHTML = aliveLead();

  var postLeadEl = document.getElementById("posthumous-lead");
  if (postLeadEl) postLeadEl.innerHTML = posthumousLead();

  var centuryLeadEl = document.getElementById("century-lead");
  if (centuryLeadEl) centuryLeadEl.innerHTML = centuryLead();

  var died21LeadEl = document.getElementById("died21-lead");
  if (died21LeadEl) died21LeadEl.innerHTML = died21Lead();

  var youngLeadEl = document.getElementById("young-lead");
  if (youngLeadEl) youngLeadEl.innerHTML = youngExtremeLead();

  var oldLeadEl = document.getElementById("old-lead");
  if (oldLeadEl) oldLeadEl.innerHTML = oldExtremeLead();
}

function renderAges() {
  var host = document.getElementById("age-chart");
  if (!host) return;
  host.replaceChildren();
  var stats = ageStats();
  ageMeanText = stats.meanText;
  fillAgeLeads(stats);
  if (typeof syncFn === "function") syncFn();
  renderAgesBeeswarm(stats);
  layoutAgesSticky();
  ageStep = "";
  ageBlendKey = "";
  syncAges();
}

function ageRefLabelLines(label, maxCss) {
  var est = function (s) { return String(s).length * 16 * 0.58; };
  if (est(label) <= maxCss) return [label];
  var words = String(label).split(" ");
  var breakAt = 0;
  for (var i = 0; i < words.length; i++) {
    if (/^\d/.test(words[i])) { breakAt = i; break; }
  }
  if (breakAt <= 0) breakAt = Math.ceil(words.length / 2);
  var head = words.slice(0, breakAt).join(" ");
  var tail = words.slice(breakAt).join(" ");
  if (!head || !tail) return [label];
  return [head, tail];
}

function ageRefLine(swarm, age, label, className) {
  var s = swarm.sAge(age);
  var a = swarm.mapPoint(s, -swarm.bandHalf * 0.92);
  var b = swarm.mapPoint(s, swarm.bandHalf * 0.92);
  // Wide: just past the band, inside the label strip. Narrow: on the axis.
  var at = swarm.vertical ? swarm.mapPoint(s, 0) : swarm.outside(age, -3);
  var wrap = svgEl("g");
  wrap.setAttribute("class", className || "ages-ref");
  if (swarm.vertical) {
    var halo = svgEl("line");
    halo.setAttribute("x1", a.x.toFixed(1));
    halo.setAttribute("y1", a.y.toFixed(1));
    halo.setAttribute("x2", b.x.toFixed(1));
    halo.setAttribute("y2", b.y.toFixed(1));
    halo.setAttribute("stroke", "#fff");
    halo.setAttribute("stroke-width", "3.5");
    halo.setAttribute("stroke-linecap", "round");
    wrap.appendChild(halo);
  }
  var line = svgEl("line");
  line.setAttribute("x1", a.x.toFixed(1));
  line.setAttribute("y1", a.y.toFixed(1));
  line.setAttribute("x2", b.x.toFixed(1));
  line.setAttribute("y2", b.y.toFixed(1));
  line.setAttribute("class", "avg-line");
  wrap.appendChild(line);
  var text = svgEl("text");
  text.setAttribute("x", at.x.toFixed(1));
  text.setAttribute("y", at.y.toFixed(1));
  text.setAttribute("text-anchor", swarm.vertical ? "middle" : (at.x < swarm.padX + 90 ? "start" : at.x > swarm.width - swarm.padX - 90 ? "end" : "middle"));
  text.setAttribute("dominant-baseline", "middle");
  text.setAttribute("class", "age-tick");
  text.style.fontSize = "1rem";
  var lines = [label];
  var fontPx = 16;
  var k = 1;
  if (swarm.vertical) {
    var host = document.getElementById("age-chart");
    var cssW = host && host.clientWidth > 40 ? host.clientWidth : swarm.width;
    k = swarm.width / cssW;
    lines = ageRefLabelLines(label, cssW / 3 - 18);
  }
  if (lines.length === 1) {
    text.textContent = lines[0];
  } else {
    lines.forEach(function (line, i) {
      var span = svgEl("tspan");
      span.setAttribute("x", at.x.toFixed(1));
      span.setAttribute("dy", i === 0 ? "-0.58em" : "1.16em");
      span.textContent = line;
      text.appendChild(span);
    });
  }
  if (swarm.vertical) {
    var widest = lines.reduce(function (m, line) { return Math.max(m, line.length); }, 0);
    var w = Math.max(36, widest * fontPx * 0.58 + 12) * k;
    var h = (fontPx * lines.length * 1.15 + 8) * k;
    var plate = svgEl("rect");
    plate.setAttribute("x", (at.x - w / 2).toFixed(1));
    plate.setAttribute("y", (at.y - h / 2).toFixed(1));
    plate.setAttribute("width", w.toFixed(1));
    plate.setAttribute("height", h.toFixed(1));
    plate.setAttribute("rx", "2");
    plate.setAttribute("fill", "#fff");
    plate.setAttribute("fill-opacity", "0.94");
    wrap.appendChild(plate);
  }
  wrap.appendChild(text);
  return wrap;
}

function agesPagePad() {
  var wrap = document.querySelector(".wrap");
  if (!wrap) return 0;
  return parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
}

function agesChartWidth() {
  var host = document.getElementById("age-chart");
  var inner = host && host.clientWidth > 40 ? host.clientWidth : 0;
  if (!inner) {
    var shell = document.querySelector(".shell");
    if (shell && shell.clientWidth > 40) {
      var cs = getComputedStyle(shell);
      var shellPad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      inner = shell.clientWidth - shellPad;
    }
  }
  if (!inner) inner = Math.max(160, window.innerWidth || 0);
  // Use the page padding beside a narrow chart. Once the chart has bled,
  // clientWidth already includes that extra.
  if (inner < 760 && host && host.getAttribute("data-bleed") !== "1") {
    inner += agesPagePad() * 2;
  }
  return inner;
}

function agesNarrow() {
  // The row serpentine is built for this width. Narrower boxes fold into columns.
  return agesChartWidth() < 760;
}

function agesChartMaxHeight() {
  // Whatever is left in the viewport once the sticky pin, caption, and scrub are in.
  var vh = window.innerHeight || document.documentElement.clientHeight || 0;
  var inset = agesStickyTop();
  var chart = document.getElementById("age-chart");
  var pin = document.getElementById("ages-pin");
  var above = 0;
  if (chart && pin) {
    above = chart.getBoundingClientRect().top - pin.getBoundingClientRect().top;
    if (above < 0) above = 0;
  }
  if (!(above > 0) && pin) {
    var header = pin.querySelector(".figcap");
    var scrub = document.getElementById("ages-scrub");
    above = (header ? header.offsetHeight : 0) + (scrub ? scrub.offsetHeight : 0);
  }
  return Math.max(120, vh - inset * 2 - above);
}

function agesLayoutKey() {
  return (agesNarrow() ? "v" : "h") + ":" + Math.round(agesChartWidth() / 24) + ":" + Math.round(agesChartMaxHeight() / 48);
}

function agesWrapOpts(ageValues) {
  var minAge = Math.floor(Math.min.apply(null, ageValues)) - 1;
  var maxAge = Math.ceil(Math.max.apply(null, ageValues)) + 1;
  if (agesNarrow()) {
    return {
      vertical: true,
      cols: 3,
      width: agesChartWidth(),
      maxHeight: agesChartMaxHeight(),
      radius: 10,
      minAge: minAge,
      maxAge: maxAge
    };
  }
  return {
    radius: 9.5,
    minAge: minAge,
    maxAge: maxAge
  };
}

function renderAgesBeeswarm(stats) {
  var mean = stats.mean;
  var meanText = stats.meanText;
  var ageValues = PEOPLE_SEEN.map(function (person) { return person.age; });
  var swarm = beeswarmWrap(PEOPLE_SEEN, agesWrapOpts(ageValues));
  var svg = svgEl("svg");
  svg.setAttribute("viewBox", "0 " + (swarm.viewY || 0) + " " + swarm.width + " " + swarm.height);
  svg.setAttribute("class", swarm.vertical ? "wide ages-wrap-vertical" : "wide");
  svg.setAttribute("role", "img");
  var chartHost = document.getElementById("age-chart");
  if (chartHost) {
    if (swarm.vertical) chartHost.setAttribute("data-bleed", "1");
    else chartHost.removeAttribute("data-bleed");
  }
  ageSvg = svg;

  var track = svgEl("path");
  track.setAttribute("d", swarm.track);
  track.setAttribute("fill", "none");
  track.setAttribute("class", "axis-line age-track");
  svg.appendChild(track);

  var ticks = svgEl("g");
  ticks.setAttribute("class", "age-axis-ticks");
  var tickMin = swarm.ticks.reduce(function (m, tick) { return Math.min(m, tick.age); }, Infinity);
  var tickMax = swarm.ticks.reduce(function (m, tick) { return Math.max(m, tick.age); }, -Infinity);
  swarm.ticks.forEach(function (tick) {
    // Keep decade marks clear of the mean / band labels when those appear.
    if (Math.abs(tick.age - mean) < 5) return;
    if (Math.abs(tick.age - stats.pLow) < 4 || Math.abs(tick.age - stats.pHigh) < 4) return;
    var line = svgEl("line");
    line.setAttribute("x1", tick.x1.toFixed(1));
    line.setAttribute("y1", tick.y1.toFixed(1));
    line.setAttribute("x2", tick.x2.toFixed(1));
    line.setAttribute("y2", tick.y2.toFixed(1));
    line.setAttribute("class", "axis-line age-tick-mark");
    ticks.appendChild(line);
    var edge = tick.age === tickMin || tick.age === tickMax;
    var wrapUnit = edge && swarm.vertical;
    var labelText = wrapUnit ? String(tick.age) : ageAxisTickLabel(tick.age, edge);
    var unitText = wrapUnit ? ageAxisTickUnit() : "";
    var labelX = tick.x;
    if (edge) {
      var widest = Math.max(labelText.length, unitText.length);
      var half = Math.max(16, widest * 16 * 0.56) / 2;
      if (labelX < half + 2) labelX = half + 2;
      if (labelX > swarm.width - half - 2) labelX = swarm.width - half - 2;
    }
    var label = svgEl("text");
    label.setAttribute("x", labelX.toFixed(1));
    label.setAttribute("y", (wrapUnit ? tick.y - 8 : tick.y).toFixed(1));
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("dominant-baseline", wrapUnit ? "auto" : "middle");
    label.setAttribute("class", "age-tick");
    label.setAttribute("font-size", "16");
    if (wrapUnit) {
      var ageLine = svgEl("tspan");
      ageLine.setAttribute("x", labelX.toFixed(1));
      ageLine.textContent = labelText;
      var unitLine = svgEl("tspan");
      unitLine.setAttribute("x", labelX.toFixed(1));
      unitLine.setAttribute("dy", "1.05em");
      unitLine.textContent = unitText;
      label.appendChild(ageLine);
      label.appendChild(unitLine);
    } else {
      label.textContent = labelText;
    }
    ticks.appendChild(label);
  });
  svg.appendChild(ticks);

  var meanWrap = svgEl("g");
  meanWrap.setAttribute("class", "ages-mean");
  meanWrap.style.opacity = "0";
  meanWrap.appendChild(ageRefLine(swarm, stats.pLow, ageBandEdgeLabel(stats.pLowText), "ages-ref ages-ref-q"));
  meanWrap.appendChild(ageRefLine(swarm, stats.pHigh, ageBandEdgeLabel(stats.pHighText), "ages-ref ages-ref-q"));
  meanWrap.appendChild(ageRefLine(swarm, mean, ageMean(meanText), "ages-ref ages-ref-mean"));
  meanWrap.setAttribute("pointer-events", "none");
  ageMeanEl = meanWrap;

  var defs = svgEl("defs");
  defs.setAttribute("class", "age-face-defs");
  svg.appendChild(defs);

  var layer = svgEl("g");
  layer.setAttribute("class", "age-dots");
  ageDots = [];
  swarm.placed.forEach(function (dot) {
    var cxNum = dot.x;
    var cyNum = dot.y;
    var cx = cxNum.toFixed(2);
    var cy = cyNum.toFixed(2);
    var group = svgEl("g");
    var ring = svgEl("circle");
    ring.setAttribute("cx", cx);
    ring.setAttribute("cy", cy);
    ring.setAttribute("r", swarm.radius + 4);
    ring.setAttribute("class", "age-ring");
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", dot.person.gender === "female" ? FEMALE_HOT : MALE_HOT);
    ring.setAttribute("stroke-width", "1.5");
    ring.setAttribute("pointer-events", "none");
    ring.setAttribute("aria-hidden", "true");
    ring.style.opacity = "0";
    group.appendChild(ring);

    var circle = svgEl("circle");
    circle.setAttribute("cx", cx);
    circle.setAttribute("cy", cy);
    circle.setAttribute("r", swarm.radius);
    circle.setAttribute("class", "age-mark");
    paintMark(circle, dot.person);
    group.appendChild(circle);

    var face = null;
    var clipCircle = null;
    var src = typeof portraitSrc === "function" ? portraitSrc(dot.person) : "";
    if (src) {
      var clipId = "age-clip-" + dot.person.i;
      var clip = svgEl("clipPath");
      clip.setAttribute("id", clipId);
      clipCircle = svgEl("circle");
      clipCircle.setAttribute("cx", cx);
      clipCircle.setAttribute("cy", cy);
      clipCircle.setAttribute("r", String(swarm.radius));
      clip.appendChild(clipCircle);
      defs.appendChild(clip);

      face = svgEl("image");
      face.setAttribute("class", "age-face");
      face.setAttribute("href", src);
      face.setAttributeNS("http://www.w3.org/1999/xlink", "href", src);
      face.setAttribute("x", (cxNum - swarm.radius).toFixed(2));
      face.setAttribute("y", (cyNum - swarm.radius).toFixed(2));
      face.setAttribute("width", String(swarm.radius * 2));
      face.setAttribute("height", String(swarm.radius * 2));
      face.setAttribute("preserveAspectRatio", "xMidYMid slice");
      face.setAttribute("clip-path", "url(#" + clipId + ")");
      face.setAttribute("pointer-events", "none");
      face.setAttribute("aria-hidden", "true");
      face.style.opacity = "0";
      group.appendChild(face);
    }

    layer.appendChild(group);
    ageDots.push({
      person: dot.person,
      group: group,
      ring: ring,
      mark: circle,
      face: face,
      clipCircle: clipCircle,
      cx: cxNum,
      cy: cyNum,
      radius: swarm.radius,
      looks: {
        age: ageLook("age", dot.person),
        band: ageLook("band", dot.person),
        alive: ageLook("alive", dot.person),
        posthumous: ageLook("posthumous", dot.person),
        century: ageLook("century", dot.person),
        died21: ageLook("died21", dot.person),
        young: ageLook("young", dot.person),
        old: ageLook("old", dot.person)
      }
    });
  });
  svg.appendChild(layer);
  // After the portraits, so the 2/3 numbers and their plates stay readable.
  svg.appendChild(meanWrap);

  document.getElementById("age-chart").appendChild(svg);
  centerAgeChartScroll();
}

function ageRank(dot, from, to) {
  var a = dot.looks[from].ring;
  var b = dot.looks[to].ring;
  if (a && b) return 3;
  if (b) return 2;
  if (a) return 1;
  return 0;
}

function applyAgeChrome(from, to, outOpacity, inOpacity) {
  var pin = document.getElementById("ages-pin");
  if (!pin) return;
  var shown = from === to || inOpacity < outOpacity ? from : to;
  Array.prototype.forEach.call(pin.querySelectorAll("[data-age-step]"), function (node) {
    var step = node.getAttribute("data-age-step");
    var opacity = 0;
    if (step === from) opacity += outOpacity;
    if (step === to && from !== to) opacity += inOpacity;
    if (from === to && step === from) opacity = 1;
    var visible = opacity > 0.02;
    node.style.opacity = opacity.toFixed(3);
    node.style.visibility = visible ? "visible" : "hidden";
    node.classList.toggle("is-on", step === shown);
    if (step === shown) node.removeAttribute("aria-hidden");
    else node.setAttribute("aria-hidden", "true");
  });
  var scrolly = document.getElementById("ages-scrolly");
  if (scrolly) scrolly.setAttribute("data-step", shown);
  if (shown === ageStep) return;
  ageStep = shown;
  if (!ageSvg) return;
  var label = shown === "band" ? t("bandAria")
    : shown === "alive" ? t("aliveAria")
    : shown === "posthumous" ? t("posthumousAria")
    : shown === "century" ? t("centuryAria")
    : shown === "died21" ? t("died21Aria")
    : shown === "young" ? t("youngAria")
    : shown === "old" ? t("oldAria")
    : ageAria(ageMeanText);
  ageSvg.setAttribute("aria-label", label);
  ageDots.forEach(function (dot) {
    dot.mark.setAttribute("aria-label", ageMarkLabel(shown, dot.person, ageHot(shown, dot.person)));
  });
}

function applyAgeBlend(from, to, t) {
  var qt = Math.round(t * 40) / 40;
  var key = from + ">" + to + "@" + qt;
  if (key === ageBlendKey) return;
  var pairChanged = ageBlendKey.split("@")[0] !== from + ">" + to;
  ageBlendKey = key;
  var text = from === to ? [1, 0] : ageTextOpacity(qt);
  applyAgeChrome(from, to, text[0], text[1]);

  var meanFrom = from === "band" ? 1 : 0;
  var meanTo = to === "band" ? 1 : 0;
  if (ageMeanEl) ageMeanEl.style.opacity = String(meanFrom + (meanTo - meanFrom) * qt);

  var layer = ageSvg && ageSvg.querySelector(".age-dots");
  if (pairChanged && layer) {
    var ranked = ageDots.slice().sort(function (a, b) {
      return ageRank(a, from, to) - ageRank(b, from, to);
    });
    ranked.forEach(function (dot) { layer.appendChild(dot.group); });
  }

  ageDots.forEach(function (dot) {
    var a = dot.looks[from];
    var b = dot.looks[to];
    var fill = ageMixHex(a.fill, a.fillRgb, b.fill, b.fillRgb, qt);
    var hot = ageMixHex(a.hot, a.hotRgb, b.hot, b.hotRgb, qt);
    var ring = a.ring + (b.ring - a.ring) * qt;
    var fade = a.fade + (b.fade - a.fade) * qt;
    var portrait = (a.portrait || 0) + ((b.portrait || 0) - (a.portrait || 0)) * qt;
    var r = dot.radius + ring * 1.2;
    var ringR = r + 3.2;
    // Grow the face out to the ring stroke so the portrait fills the highlighted disk.
    var faceR = r + (ringR - r) * portrait;
    dot.mark.setAttribute("fill", fill);
    dot.mark.dataset.fill = fill;
    dot.mark.dataset.hot = hot;
    dot.mark.style.opacity = (fade * (1 - portrait)).toFixed(3);
    dot.mark.setAttribute("r", r.toFixed(2));
    dot.ring.setAttribute("r", ringR.toFixed(2));
    dot.ring.style.opacity = ring.toFixed(3);
    if (dot.face) {
      var d = faceR * 2;
      dot.face.setAttribute("x", (dot.cx - faceR).toFixed(2));
      dot.face.setAttribute("y", (dot.cy - faceR).toFixed(2));
      dot.face.setAttribute("width", d.toFixed(2));
      dot.face.setAttribute("height", d.toFixed(2));
      dot.face.style.opacity = (fade * portrait).toFixed(3);
      if (dot.clipCircle) dot.clipCircle.setAttribute("r", faceR.toFixed(2));
    }
  });
}

var AGE_PARK = 0.28;

function ageSmoother(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function ageSlipProgress() {
  // Start at 0 so the swarm is clear on entry; the first slip rises on scroll.
  return agesScrollProgress() * AGE_ORDER.length;
}

function ageSlipLocal(p, n) {
  if (n <= 1) return p;
  return AGE_PARK + (p - (n - 1)) * (1 - AGE_PARK);
}

function ageCardShift(t, travel) {
  var enterEnd = 0.28;
  var exitStart = 0.55;
  if (t <= enterEnd) return travel + ageSmoother(t / enterEnd) * (0 - travel);
  if (t >= exitStart) return ageSmoother((t - exitStart) / (1 - exitStart)) * -travel;
  return 0;
}

function ageCardOpacity(t) {
  if (t <= 0.22) return ageSmoother(t / 0.22);
  if (t >= 0.78) return ageSmoother((1 - t) / 0.22);
  return 1;
}

function measureAgeSlips() {
  var overlay = document.getElementById("age-comments");
  if (!overlay) return;
  Array.prototype.forEach.call(overlay.querySelectorAll(".ages-slip"), function (slip) {
    slip.dataset.h = String(slip.offsetHeight || 0);
  });
}

function paintAgeSlips() {
  var overlay = document.getElementById("age-comments");
  if (!overlay) return;
  var reduced = ageReduced();
  var stepIndex = 0;
  if (reduced) {
    var raw = Math.max(0, Math.min(0.9999, agesScrollProgress())) * AGE_ORDER.length;
    stepIndex = raw < AGE_PARK ? 0 : Math.min(AGE_ORDER.length, Math.floor(raw) + 1);
  }
  var p = ageSlipProgress();
  var travel = Math.max(160, overlay.clientHeight || 0);
  var slips = overlay.querySelectorAll(".ages-slip");
  Array.prototype.forEach.call(slips, function (slip) {
    var n = Number(slip.getAttribute("data-step")) || 1;
    var local = ageSlipLocal(p, n);
    var shift;
    var opacity;
    if (reduced) {
      shift = 0;
      opacity = stepIndex && n === stepIndex ? 1 : 0;
    } else if (local < 0) {
      shift = travel;
      opacity = 0;
    } else if (local > 1) {
      shift = -travel;
      opacity = 0;
    } else {
      shift = ageCardShift(local, travel);
      opacity = ageCardOpacity(local);
    }
    slip.style.transform = "translate(-50%, -50%) translateY(" + shift.toFixed(2) + "px)";
    slip.style.opacity = opacity.toFixed(3);
    var live = reduced ? n === stepIndex : opacity > 0.15 && local >= 0 && local <= 1;
    slip.classList.toggle("is-live", live);
    if (live) slip.removeAttribute("aria-hidden");
    else slip.setAttribute("aria-hidden", "true");
  });
}

var ageScrubbing = false;

function buildAgeScrub() {
  var host = document.getElementById("ages-scrub-marks");
  if (!host) return;
  host.replaceChildren();
  var n = AGE_ORDER.length;
  for (var i = 0; i <= n; i++) {
    var mark = document.createElement("span");
    mark.className = "ages-scrub-mark";
    mark.style.left = ((i / n) * 100).toFixed(2) + "%";
    host.appendChild(mark);
  }
  var input = document.getElementById("ages-scrub-input");
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("pointerdown", function () { ageScrubbing = true; });
    input.addEventListener("input", onAgeScrubInput);
    input.addEventListener("change", onAgeScrubEnd);
    input.addEventListener("pointerup", onAgeScrubEnd);
    input.addEventListener("keyup", onAgeScrubEnd);
  }
}

function ageScrollToProgress(p) {
  var scrolly = document.getElementById("ages-scrolly");
  var pin = document.getElementById("ages-pin");
  if (!scrolly || !pin) return;
  p = Math.max(0, Math.min(1, p));
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var wantTop = agesStickyTop() - p * travel;
  var dy = scrolly.getBoundingClientRect().top - wantTop;
  if (Math.abs(dy) > 0.5) window.scrollBy(0, dy);
  if (typeof syncSectionFade === "function") syncSectionFade();
  syncAges();
}

function onAgeScrubInput() {
  var input = document.getElementById("ages-scrub-input");
  var scrub = document.getElementById("ages-scrub");
  if (!input) return;
  ageScrubbing = true;
  if (scrub) scrub.classList.add("is-scrubbing");
  var p = Number(input.value) / 1000;
  if (scrub) scrub.style.setProperty("--ages-t", (Math.max(0, Math.min(1, p)) * 100).toFixed(2) + "%");
  ageScrollToProgress(p);
}

function onAgeScrubEnd() {
  var scrub = document.getElementById("ages-scrub");
  ageScrubbing = false;
  if (scrub) scrub.classList.remove("is-scrubbing");
  paintAgeScrub();
}

function paintAgeScrub() {
  var scrub = document.getElementById("ages-scrub");
  var input = document.getElementById("ages-scrub-input");
  if (!scrub) return;
  var p = agesScrollProgress();
  scrub.style.setProperty("--ages-t", (p * 100).toFixed(2) + "%");
  if (input && !ageScrubbing) input.value = String(Math.round(p * 1000));
}

function layoutAgesSticky() {
  var scrolly = document.getElementById("ages-scrolly");
  var steps = document.getElementById("ages-steps");
  if (!scrolly || !steps) return;
  var sticky = agesUseSticky();
  scrolly.classList.toggle("is-sticky", sticky);
  steps.style.display = sticky ? "" : "none";
  buildAgeScrub();
  measureAgeSlips();
}

function syncAges() {
  if (!document.getElementById("ages-scrolly")) return;
  var blend = ageBlend(agesScrollProgress());
  applyAgeBlend(blend.from, blend.to, blend.t);
  paintAgeSlips();
  paintAgeScrub();
}

function centerAgeChartScroll() {
  var chart = document.getElementById("age-chart");
  if (!chart) return;
  requestAnimationFrame(function () {
    var maxScroll = chart.scrollWidth - chart.clientWidth;
    if (maxScroll > 0) chart.scrollLeft = maxScroll / 2;
    else chart.scrollLeft = 0;
  });
}
