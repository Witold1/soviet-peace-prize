var YEAR_AXIS_LABELS = [];
var YEAR_AXIS = null;
var YEARS_MODE_KEY = "laureates-years-mode";

// Fig. 4 scrolly: squares, stretched spans, then the announcement chart.
// The later announce steps keep that chart and swap the former 4a tooltips as slips.
var YEAR_ORDER = ["award", "columns", "span", "announce", "announce", "announce", "announce", "announce", "announce", "announce"];
var YEAR_ASM = null;
function syncYearsModeControls() {
  document.documentElement.setAttribute("data-years-mode", "stretched");
  try { localStorage.setItem(YEARS_MODE_KEY, "stretched"); } catch (err) {}
  try {
    var url = new URL(window.location.href);
    if (url.searchParams.has("years")) {
      url.searchParams.delete("years");
      history.replaceState(null, "", url);
    }
  } catch (err) {}
}

function yearFillOf(person) {
  return person.gender === "female" ? FEMALE : MALE;
}

function yearHotOf(person) {
  return person.gender === "female" ? FEMALE_HOT : MALE_HOT;
}

function sortYearStack(a, b) {
  if (a.gender !== b.gender) return a.gender === "female" ? -1 : 1;
  return sortName(a).localeCompare(sortName(b), lang);
}

function paintYearMark(node, person) {
  paintMark(node, person, yearFillOf(person), yearHotOf(person));
}

function yearSmooth(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}

function yearReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function yearsStickyTop() {
  return document.documentElement.getAttribute("data-display") === "phone" ? 8 : 16;
}

function yearsScrollProgress() {
  var scrolly = document.getElementById("years-scrolly");
  var pin = document.getElementById("years-pin");
  if (!scrolly || !pin || yearReduced()) return 1;
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var passed = Math.min(travel, Math.max(0, yearsStickyTop() - scrolly.getBoundingClientRect().top));
  return travel > 0 ? passed / travel : 0;
}

function yearPhase(progress) {
  if (yearReduced()) return { step: "announce", spanT: 1, lowerT: 1, noteT: 1, chartT: 1, lead: false };
  var n = YEAR_ORDER.length;
  var x = Math.max(0, Math.min(0.9999, progress)) * n;
  var i = Math.floor(x);
  var local = x - i;
  var spanT = 0;
  var lowerT = 0;
  var noteT = 0;
  var chartT = 0;
  if (i === 0) {
    spanT = 0;
    chartT = 0;
  } else if (i === 1) {
    // Second subsection: chart rises in the way 4a’s lower rail does.
    spanT = 0;
    chartT = local < 0.58 ? yearSmooth(local / 0.58) : 1;
  } else if (i === 2) {
    spanT = local < 0.42 ? yearSmooth(local / 0.42) : 1;
    chartT = 1;
  } else if (i === 3) {
    spanT = 1;
    chartT = 1;
    lowerT = local < 0.55 ? yearSmooth(local / 0.55) : 1;
    noteT = 1;
  } else {
    spanT = 1;
    chartT = 1;
    lowerT = 1;
    noteT = 1;
  }
  return {
    step: YEAR_ORDER[i] || "announce",
    spanT: spanT,
    lowerT: lowerT,
    noteT: noteT,
    chartT: chartT,
    lead: i === 0
  };
}

function layoutYears() {
  var scrolly = document.getElementById("years-scrolly");
  var steps = document.getElementById("years-steps");
  if (!scrolly || !steps) return;
  var reduced = yearReduced();
  scrolly.classList.toggle("is-sticky", !reduced);
  steps.style.display = reduced ? "none" : "";
  buildYearScrub();
  measureYearSlips();
}

function fitYearVerticalFrame(g) {
  var asm = YEAR_ASM;
  if (!asm || !asm.vertical || !asm.svg) return;
  var x = asm.vbX0 + (asm.vbX1 - asm.vbX0) * g;
  var w = asm.vbW0 + (asm.vbW1 - asm.vbW0) * g;
  if (w < 1) w = 1;
  asm.svg.setAttribute("viewBox", x.toFixed(2) + " 0 " + w.toFixed(2) + " " + asm.vbH.toFixed(2));
  asm.svg.setAttribute("preserveAspectRatio", "none");
  asm.svg.style.width = "100%";
  asm.svg.style.height = asm.pixelH.toFixed(1) + "px";
  asm.svg.style.maxWidth = "100%";
  asm.svg.style.maxHeight = "none";
}

var yearScrubbing = false;

function buildYearScrub() {
  var host = document.getElementById("years-scrub-marks");
  if (!host) return;
  host.replaceChildren();
  var n = YEAR_ORDER.length;
  for (var i = 0; i <= n; i++) {
    var mark = document.createElement("span");
    mark.className = "years-scrub-mark";
    mark.style.left = ((i / n) * 100).toFixed(2) + "%";
    host.appendChild(mark);
  }
  var input = document.getElementById("years-scrub-input");
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("pointerdown", function () { yearScrubbing = true; });
    input.addEventListener("input", onYearScrubInput);
    input.addEventListener("change", onYearScrubEnd);
    input.addEventListener("pointerup", onYearScrubEnd);
    input.addEventListener("keyup", onYearScrubEnd);
  }
}

function yearScrollToProgress(p) {
  var scrolly = document.getElementById("years-scrolly");
  var pin = document.getElementById("years-pin");
  if (!scrolly || !pin) return;
  p = Math.max(0, Math.min(1, p));
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var wantTop = yearsStickyTop() - p * travel;
  var dy = scrolly.getBoundingClientRect().top - wantTop;
  if (Math.abs(dy) > 0.5) window.scrollBy(0, dy);
  if (typeof syncSectionFade === "function") syncSectionFade();
  syncYears();
}

function onYearScrubInput() {
  var input = document.getElementById("years-scrub-input");
  var scrub = document.getElementById("years-scrub");
  if (!input) return;
  yearScrubbing = true;
  if (scrub) scrub.classList.add("is-scrubbing");
  var p = Number(input.value) / 1000;
  if (scrub) scrub.style.setProperty("--years-t", (Math.max(0, Math.min(1, p)) * 100).toFixed(2) + "%");
  yearScrollToProgress(p);
}

function onYearScrubEnd() {
  var scrub = document.getElementById("years-scrub");
  yearScrubbing = false;
  if (scrub) scrub.classList.remove("is-scrubbing");
  paintYearScrub();
}

function paintYearScrub() {
  var scrub = document.getElementById("years-scrub");
  var input = document.getElementById("years-scrub-input");
  if (!scrub) return;
  var p = yearsScrollProgress();
  scrub.style.setProperty("--years-t", (p * 100).toFixed(2) + "%");
  if (input && !yearScrubbing) input.value = String(Math.round(p * 1000));
}

function paintYearFrame(step) {
  var mode = step === "columns" ? "prize" : step;
  Array.prototype.forEach.call(document.querySelectorAll("[data-year-step]"), function (el) {
    el.classList.toggle("is-on", el.getAttribute("data-year-step") === mode);
  });
  var stage = document.querySelector("#years .years-stage");
  var lead = step === "award";
  var wasLead = !!(stage && stage.classList.contains("is-lead"));
  if (stage) stage.classList.toggle("is-lead", lead);
  if (wasLead !== lead) measureYearSlips();
}

function yearEnterLocal(c, along, stack) {
  if (c >= 1) return 1;
  if (c <= 0) return 0;
  var start = 0.16 + along * 0.5 + Math.min(stack || 0, 8) * 0.03;
  return yearSmooth(Math.max(0, Math.min(1, (c - start) / 0.24)));
}

function paintYearAxisEntrance(c) {
  var axis = YEAR_AXIS;
  if (!axis || !axis.baseline) return;
  var line = axis.baseline;
  var len = axis.baseLen;
  if (!len) {
    len = Math.hypot(
      (+line.getAttribute("x2") || 0) - (+line.getAttribute("x1") || 0),
      (+line.getAttribute("y2") || 0) - (+line.getAttribute("y1") || 0)
    ) || 1;
    axis.baseLen = len;
  }
  if (c >= 1) {
    line.removeAttribute("stroke-dasharray");
    line.removeAttribute("stroke-dashoffset");
  } else {
    var drawn = c <= 0 ? 0 : c >= 0.42 ? 1 : yearSmooth(c / 0.42);
    line.setAttribute("stroke-dasharray", len.toFixed(2));
    line.setAttribute("stroke-dashoffset", (len * (1 - drawn)).toFixed(2));
  }
  var ticks = axis.ticks || [];
  ticks.forEach(function (tick, index) {
    var along = ticks.length > 1 ? index / (ticks.length - 1) : 0;
    tick.setAttribute("opacity", yearEnterLocal(Math.min(1, c / 0.72), along, 0).toFixed(3));
  });
  YEAR_AXIS_LABELS.forEach(function (lab, index) {
    var n = YEAR_AXIS_LABELS.length;
    var along = n > 1 ? index / (n - 1) : 0;
    lab.el.setAttribute("opacity", yearEnterLocal(Math.min(1, c / 0.78), along, 0).toFixed(3));
  });
}

function paintYearMarkEntrance(c) {
  var asm = YEAR_ASM;
  if (!asm || !asm.marks) return;
  asm.marks.forEach(function (mark) {
    var t = yearEnterLocal(c, mark.yearT || 0, mark.stack || 0);
    if (mark.vertical) {
      if (mark.w == null) return;
      var w = mark.w * t;
      mark.el.setAttribute("width", (t > 0.03 ? Math.max(w, 0.6) : 0).toFixed(2));
      if (mark.hatch) {
        mark.hatch.setAttribute("width", Math.max(w, 0).toFixed(2));
        mark.hatch.setAttribute("opacity", (t * (mark.span ? 1 : 0)).toFixed(3));
      }
      return;
    }
    if (mark.h == null) return;
    var h = mark.h * t;
    var y = mark.y + mark.h - h;
    mark.el.setAttribute("y", y.toFixed(2));
    mark.el.setAttribute("height", (t > 0.03 ? Math.max(h, 0.5) : 0).toFixed(2));
    if (mark.hatch) {
      mark.hatch.setAttribute("y", y.toFixed(2));
      mark.hatch.setAttribute("height", Math.max(h, 0).toFixed(2));
    }
  });
}

function applyYearChartEntrance(phase) {
  var chart = document.getElementById("year-chart");
  if (!chart) return;
  var c = phase && phase.chartT != null ? phase.chartT : 1;
  if (yearReduced()) c = 1;
  var lead = !!(phase && phase.lead);
  chart.hidden = false;
  chart.style.opacity = "";
  chart.style.transform = "";
  chart.style.pointerEvents = !lead && c > 0.45 ? "" : "none";
  chart.setAttribute("aria-hidden", lead || c < 0.12 ? "true" : "false");
  paintYearAxisEntrance(lead ? 0 : c);
  paintYearMarkEntrance(lead ? 0 : c);
}

function applyYearAssembly(phase) {
  var asm = YEAR_ASM;
  if (!asm) return;
  applyYearChartEntrance(phase);
  var g = phase.lowerT;
  asm.marks.forEach(function (mark) {
    if (mark.vertical) return;
    mark.el.setAttribute("x", mark.x1.toFixed(2));
    mark.el.setAttribute("width", Math.max(mark.w1, 1).toFixed(2));
    if (mark.hatch) {
      mark.hatch.setAttribute("x", mark.x1.toFixed(2));
      mark.hatch.setAttribute("width", Math.max(mark.w1, 1).toFixed(2));
      mark.hatch.setAttribute("opacity", mark.span ? "1" : "0");
    }
  });
  asm.ribbons.forEach(function (rib) {
    if (rib.vertical) {
      var yL = rib.yL1;
      var yR = rib.yR1;
      if (yR < yL) yR = yL;
      var xEnd = rib.x0 + (rib.x1 - rib.x0) * g;
      if (rib.x1 < rib.x0) {
        if (xEnd > rib.x0 - 1) xEnd = rib.x0 - 1;
      } else if (xEnd < rib.x0 + 1) xEnd = rib.x0 + 1;
      rib.path.setAttribute("d", announceRibbonPathVertical(yL, yR, rib.x0, rib.yTip, xEnd));
      if (rib.prize) {
        rib.prize.setAttribute("x", (rib.x0 - 3.5).toFixed(2));
        rib.prize.setAttribute("y", yL.toFixed(2));
        rib.prize.setAttribute("width", "7");
        rib.prize.setAttribute("height", Math.max(yR - yL, 4).toFixed(2));
      }
      var vr = rib.tipR * (0.25 + 0.75 * g);
      rib.tip.setAttribute("points", announceDiamondPoints(xEnd, rib.yTip, vr));
      if (rib.hit) {
        var vpad = 10;
        var minY = Math.min(yL, yR, rib.yTip) - vpad;
        var maxY = Math.max(yL, yR, rib.yTip) + vpad;
        var minX = Math.min(rib.x0, xEnd) - vpad;
        var maxX = Math.max(rib.x0, xEnd) + vr + vpad;
        rib.hit.setAttribute("x", minX.toFixed(2));
        rib.hit.setAttribute("y", minY.toFixed(2));
        rib.hit.setAttribute("width", (maxX - minX).toFixed(2));
        rib.hit.setAttribute("height", (maxY - minY).toFixed(2));
      }
      return;
    }
    var xL = rib.xL1;
    var xR = rib.xR1;
    if (xR < xL) xR = xL;
    var yEnd = rib.y0 + (rib.y1 - rib.y0) * g;
    if (yEnd < rib.y0 + 1) yEnd = rib.y0 + 1;
    rib.path.setAttribute("d", announceRibbonPath(xL, xR, rib.y0, rib.xTip, yEnd));
    if (rib.prize) {
      rib.prize.setAttribute("x", xL.toFixed(2));
      rib.prize.setAttribute("width", Math.max(xR - xL, 4).toFixed(2));
      rib.prize.setAttribute("y", (rib.y0 - 3.5).toFixed(2));
    }
    var r = rib.tipR * (0.25 + 0.75 * g);
    rib.tip.setAttribute("points", announceDiamondPoints(rib.xTip, yEnd, r));
    if (rib.hit) {
      var pad = 10;
      var minX = Math.min(xL, xR, rib.xTip) - pad;
      var maxX = Math.max(xL, xR, rib.xTip) + pad;
      rib.hit.setAttribute("x", minX.toFixed(2));
      rib.hit.setAttribute("y", (rib.y0 - pad).toFixed(2));
      rib.hit.setAttribute("width", (maxX - minX).toFixed(2));
      rib.hit.setAttribute("height", (yEnd - rib.y0 + r + pad * 2).toFixed(2));
    }
  });
  if (asm.vertical) fitYearVerticalFrame(g);
  if (asm.lower) {
    var drop = asm.vertical ? 0 : (1 - g) * -26;
    var slide = asm.vertical ? (1 - g) * -28 : 0;
    asm.lower.setAttribute("transform", "translate(" + slide.toFixed(2) + "," + drop.toFixed(2) + ")");
    asm.lower.style.opacity = g.toFixed(3);
    asm.lower.style.pointerEvents = g > 0.35 ? "auto" : "none";
    if (g > 0.35) asm.lower.removeAttribute("aria-hidden");
    else asm.lower.setAttribute("aria-hidden", "true");
  }
  paintYearNotes();
  if (asm.svg) {
    var key = g > 0.45 ? "yearAssembleAria" : "yearAria";
    if (asm.ariaKey !== key) {
      asm.ariaKey = key;
      asm.svg.setAttribute("aria-label", t(key));
    }
  }
}

var YEAR_PARK = 0.28;

function yearSlipProgress() {
  return yearsScrollProgress() * YEAR_ORDER.length;
}

function paintYearNotes() {
  var asm = YEAR_ASM;
  if (!asm || !asm.noteList) return;
  var p = yearSlipProgress();
  asm.noteList.forEach(function (group, index) {
    var local = yearSlipLocal(p, index + 5);
    var opacity = local >= 0.22 ? 1 : local <= 0 ? 0 : yearSmooth(local / 0.22);
    group.style.opacity = opacity.toFixed(3);
    var frame = group.querySelector(".announce-note-frame");
    if (!frame) return;
    var frameOpacity = 0;
    if (local > 0 && local < 0.72) {
      if (local < 0.2) frameOpacity = yearSmooth(local / 0.2);
      else if (local > 0.5) frameOpacity = yearSmooth((0.72 - local) / 0.22);
      else frameOpacity = 1;
    }
    frame.style.opacity = frameOpacity.toFixed(3);
  });
}

function yearSlipLocal(p, n) {
  if (n <= 1) {
    // Rise from below across the award step, hold, then exit as the chart arrives.
    if (p <= 0) return 0;
    if (p < 0.42) return yearSmooth(p / 0.42) * 0.4;
    if (p < 1) return 0.4;
    return 0.4 + (p - 1) * 0.75;
  }
  return YEAR_PARK + (p - (n - 1)) * (1 - YEAR_PARK);
}

function yearCardShift(t, travel) {
  var enterEnd = 0.28;
  var exitStart = 0.55;
  if (t <= enterEnd) return travel + yearSmooth(t / enterEnd) * (0 - travel);
  if (t >= exitStart) return yearSmooth((t - exitStart) / (1 - exitStart)) * -travel;
  return 0;
}

function yearCardOpacity(t) {
  if (t <= 0.22) return yearSmooth(t / 0.22);
  if (t >= 0.78) return yearSmooth((1 - t) / 0.22);
  return 1;
}

function measureYearSlips() {
  var overlay = document.getElementById("year-comments");
  if (!overlay) return;
  Array.prototype.forEach.call(overlay.querySelectorAll(".years-slip"), function (slip) {
    slip.dataset.h = String(slip.offsetHeight || 0);
  });
}

function paintYearSlips() {
  var overlay = document.getElementById("year-comments");
  if (!overlay) return;
  if (yearReduced()) return;
  var p = yearSlipProgress();
  var travel = Math.max(140, overlay.clientHeight || 0);
  Array.prototype.forEach.call(overlay.querySelectorAll(".years-slip"), function (slip) {
    var n = Number(slip.getAttribute("data-step")) || 1;
    var local = yearSlipLocal(p, n);
    var shift;
    var opacity;
    if (local < 0) {
      shift = travel;
      opacity = 0;
    } else if (local > 1) {
      shift = -travel;
      opacity = 0;
    } else {
      shift = yearCardShift(local, travel);
      opacity = yearCardOpacity(local);
    }
    slip.style.transform = "translate(-50%, -50%) translateY(" + shift.toFixed(2) + "px)";
    slip.style.opacity = opacity.toFixed(3);
    var live = opacity > 0.15 && local >= 0 && local <= 1;
    slip.classList.toggle("is-live", live);
    if (live) slip.removeAttribute("aria-hidden");
    else slip.setAttribute("aria-hidden", "true");
  });
}

function syncYears() {
  var pin = document.getElementById("years-pin");
  if (!pin) return;
  pin.scrollTop = 0;
  var phase = yearPhase(yearsScrollProgress());
  paintYearFrame(phase.step);
  applyYearAssembly(phase);
  paintYearSlips();
  paintYearScrub();
}

function refreshYearCopy() {
  var cap = document.getElementById("cap-year");
  if (!cap) return;
  cap.setAttribute("data-i18n", "capYear");
  cap.textContent = t("capYear");
}

function renderYears() {
  document.getElementById("year-chart").replaceChildren();
  YEAR_AXIS_LABELS = [];
  YEAR_AXIS = null;
  YEAR_ASM = { marks: [], ribbons: [], notes: null, lower: null, svg: null, ariaKey: "", vertical: false };
  if (typeof announceEvents === "function") ANNOUNCE_EVENTS = announceEvents();

  const byYear = new Map();
  PEOPLE_SEEN.forEach(function (person) {
    if (!byYear.has(person.year)) byYear.set(person.year, []);
    byYear.get(person.year).push(person);
  });
  const cohorts = Array.from(byYear.entries()).sort(function (a, b) {
    return a[1][0].yearStart - b[1][0].yearStart || a[0].localeCompare(b[0]);
  });

  refreshYearCopy();

  if (typeof yearChartNarrow === "function" && yearChartNarrow()) renderYearsVertical(cohorts);
  else renderYearsTimeline(cohorts);

  layoutYears();
  syncYears();
}

function renderYearsTimeline(cohorts) {
  const minYear = 1950;
  const maxYear = 1990;
  const plotW = 960;
  const step = 20;
  const size = 16;
  const maxStack = Math.max.apply(null, cohorts.map(function (entry) { return entry[1].length; }));
  const padL = 20;
  const padR = 16;
  const padT = 6;
  const plotH = maxStack * step;
  const axisY = padT + plotH;
  const labelY = axisY + 16;
  const yFlow = labelY + 14;
  const yAnnounce = yFlow + 168;
  const width = padL + plotW + padR;
  const height = yAnnounce + 36;
  YEAR_AXIS = {
    axisY: axisY,
    labelY0: labelY,
    labelY1: labelY,
    width: width,
    height0: height,
    height1: height,
    svg: null
  };

  function xYear(year) {
    return padL + (year - minYear) / (maxYear - minYear) * plotW;
  }

  const svg = svgEl("svg");
  svg.setAttribute("viewBox", "0 0 " + width + " " + height);
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.setAttribute("class", "wide year-assemble");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", t("yearAria"));
  svg.appendChild(yearHatchDefs());
  YEAR_AXIS.svg = svg;

  const stalinGroup = svgEl("g");
  stalinGroup.setAttribute("class", "era-stalin");
  const leninGroup = svgEl("g");
  leninGroup.setAttribute("class", "era-lenin");
  const hatchGroup = svgEl("g");
  hatchGroup.setAttribute("class", "year-span-hatch");
  hatchGroup.setAttribute("pointer-events", "none");

  const axis = svgEl("line");
  axis.setAttribute("x1", padL);
  axis.setAttribute("x2", padL + plotW);
  axis.setAttribute("y1", axisY);
  axis.setAttribute("y2", axisY);
  axis.setAttribute("class", "axis-line year-axis-baseline");
  svg.appendChild(axis);
  YEAR_AXIS.baseline = axis;
  YEAR_AXIS.ticks = [];

  for (let tick = minYear; tick <= maxYear; tick += 5) {
    const x = xYear(tick);
    const tickLine = svgEl("line");
    tickLine.setAttribute("x1", x);
    tickLine.setAttribute("x2", x);
    tickLine.setAttribute("y1", axisY);
    tickLine.setAttribute("y2", axisY + 5);
    tickLine.setAttribute("class", "axis-line year-axis-tick");
    svg.appendChild(tickLine);
    YEAR_AXIS.ticks.push(tickLine);
    const label = svgEl("text");
    label.setAttribute("x", x);
    label.setAttribute("y", labelY);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "axis year-axis-label");
    label.textContent = String(tick);
    svg.appendChild(label);
    YEAR_AXIS_LABELS.push({ el: label, y0: labelY, y1: labelY });
  }

  cohorts.forEach(function (entry) {
    const bounds = cohortBounds(entry[0]);
    const isSpan = bounds[1] > bounds[0];
    const mid = (bounds[0] + bounds[1]) / 2;
    const x0 = xYear(mid) - size / 2;
    const w0 = size;
    const x1 = xYear(bounds[0]) - size / 2;
    const w1 = xYear(bounds[1]) - xYear(bounds[0]) + size;
    const ordered = entry[1].slice().sort(sortYearStack);
    ordered.forEach(function (person, index) {
      const y = axisY - index * step - size;
      const rect = svgEl("rect");
      rect.setAttribute("x", x0.toFixed(2));
      rect.setAttribute("y", y.toFixed(2));
      rect.setAttribute("width", w0.toFixed(2));
      rect.setAttribute("height", size);
      paintYearMark(rect, person);
      var hatchRect = null;
      if (isSpan) {
        hatchRect = svgEl("rect");
        hatchRect.setAttribute("x", x0.toFixed(2));
        hatchRect.setAttribute("y", y.toFixed(2));
        hatchRect.setAttribute("width", w0.toFixed(2));
        hatchRect.setAttribute("height", size);
        hatchRect.setAttribute("fill", "url(#year-span-hatch)");
        hatchRect.setAttribute("opacity", "0");
        hatchRect.setAttribute("pointer-events", "none");
        hatchGroup.appendChild(hatchRect);
      }
      (person.series === "stalin" ? stalinGroup : leninGroup).appendChild(rect);
      if (YEAR_ASM) {
        YEAR_ASM.marks.push({
          el: rect,
          hatch: hatchRect,
          span: isSpan,
          x0: x0,
          w0: w0,
          x1: x1,
          w1: w1,
          y: y,
          h: size,
          yearT: (mid - minYear) / (maxYear - minYear),
          stack: index
        });
      }
    });
  });

  svg.appendChild(stalinGroup);
  svg.appendChild(leninGroup);
  svg.appendChild(hatchGroup);
  document.getElementById("year-chart").appendChild(svg);
  if (YEAR_ASM) YEAR_ASM.svg = svg;
  if (typeof mountYearAnnounce === "function") {
    mountYearAnnounce(svg, {
      xYear: xYear,
      size: size,
      minYear: minYear,
      maxYear: maxYear,
      padL: padL,
      plotW: plotW,
      yFlow: yFlow,
      yAnnounce: yAnnounce
    });
  }
}

var YEAR_VERT_KEY = "";

function yearsVerticalStale() {
  if (!YEAR_ASM || !YEAR_ASM.vertical) return false;
  var host = document.getElementById("year-chart");
  var w = host ? host.clientWidth : 0;
  return (w + "x" + window.innerHeight) !== YEAR_VERT_KEY;
}

function yearVerticalFrameHeight() {
  var pin = document.getElementById("years-pin");
  var chart = document.getElementById("year-chart");
  var chrome = 0;
  if (pin) {
    var pinStyle = getComputedStyle(pin);
    chrome += (parseFloat(pinStyle.paddingTop) || 0) + (parseFloat(pinStyle.paddingBottom) || 0);
    Array.prototype.forEach.call(pin.children, function (el) {
      var style = getComputedStyle(el);
      if (style.display === "none" || style.position === "absolute") return;
      var margin = (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
      if (chart && el.contains(chart)) {
        chrome += margin;
        return;
      }
      chrome += el.offsetHeight + margin;
    });
  }
  return Math.max(280, Math.round(window.innerHeight - yearsStickyTop() - chrome));
}

function renderYearsVertical(cohorts) {
  var minYear = 1950;
  var maxYear = 1990;
  var spanYears = maxYear - minYear;
  var maxStack = Math.max.apply(null, cohorts.map(function (entry) { return entry[1].length; }).concat([1]));
  var host = document.getElementById("year-chart");
  var hostW = host && host.clientWidth > 40 ? host.clientWidth : 320;
  var maxH = yearVerticalFrameHeight();
  // Each frame is the full column. Years run downward and stay inside the
  // frame, including the first and last label. Stacks grow to the right.
  var endPad = 16;
  var plotLen = Math.max(spanYears, maxH - endPad * 2);
  var yearPitch = plotLen / spanYears;
  var tickStep = yearPitch * 5 < 20 ? 10 : 5;
  var labelSlot = 58;
  var rightPad = 8;
  var cellH = Math.max(4, Math.min(yearPitch - 1.5, yearPitch * (16 / 24)));
  var inner = Math.max(cellH, hostW - labelSlot - rightPad);
  var step = maxStack > 0 ? inner / maxStack : inner;
  var cellW = Math.max(4, Math.min(step - 1.5, step * (16 / 20)));

  var announceLeft = 0;
  var columnsLeft = hostW;
  var axisX = columnsLeft + labelSlot;

  function yYear(year) {
    return endPad + (year - minYear) / spanYears * plotLen;
  }

  var maxN = 1;
  if (typeof announceEvents === "function") {
    announceEvents().forEach(function (ev) { if (ev.n > maxN) maxN = ev.n; });
  }
  var maxR = 2.4 + Math.sqrt(maxN) * 3.1;
  var labelX4a = announceLeft + 50;
  var spineX = labelX4a + 8 + maxR;
  var rightSlot = 56;
  var xMouth = hostW - rightSlot;
  var labelRight = xMouth + 8;

  YEAR_ASM.vertical = true;
  YEAR_ASM.vbX0 = columnsLeft;
  YEAR_ASM.vbW0 = hostW;
  YEAR_ASM.vbX1 = announceLeft;
  YEAR_ASM.vbW1 = hostW;
  YEAR_ASM.vbH = maxH;
  YEAR_ASM.pixelH = maxH;
  YEAR_ASM.scale = 1;
  YEAR_VERT_KEY = hostW + "x" + window.innerHeight;

  var svg = svgEl("svg");
  svg.setAttribute("viewBox", columnsLeft + " 0 " + hostW + " " + maxH);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("class", "wide year-assemble is-vertical");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", t("yearAria"));
  svg.style.width = "100%";
  svg.style.height = maxH.toFixed(1) + "px";
  svg.style.maxWidth = "100%";
  svg.style.maxHeight = "none";
  svg.appendChild(yearHatchDefs());

  var stalinGroup = svgEl("g");
  stalinGroup.setAttribute("class", "era-stalin");
  var leninGroup = svgEl("g");
  leninGroup.setAttribute("class", "era-lenin");
  var hatchGroup = svgEl("g");
  hatchGroup.setAttribute("class", "year-span-hatch");
  hatchGroup.setAttribute("pointer-events", "none");

  var yearAxis = svgEl("g");
  yearAxis.setAttribute("class", "year-axis");
  var axis = svgEl("line");
  axis.setAttribute("x1", axisX);
  axis.setAttribute("x2", axisX);
  axis.setAttribute("y1", yYear(minYear));
  axis.setAttribute("y2", yYear(maxYear));
  axis.setAttribute("class", "axis-line");
  YEAR_AXIS = { svg: svg, baseline: axis, ticks: [], baseLen: 0 };
  yearAxis.appendChild(axis);

  for (var tick = minYear; tick <= maxYear; tick += tickStep) {
    var y = yYear(tick);
    var tickLine = svgEl("line");
    tickLine.setAttribute("x1", axisX);
    tickLine.setAttribute("x2", axisX - 5);
    tickLine.setAttribute("y1", y);
    tickLine.setAttribute("y2", y);
    tickLine.setAttribute("class", "axis-line");
    yearAxis.appendChild(tickLine);
    YEAR_AXIS.ticks.push(tickLine);
    var label = svgEl("text");
    label.setAttribute("x", axisX - 8);
    label.setAttribute("y", y);
    label.setAttribute("text-anchor", "end");
    label.setAttribute("dominant-baseline", "middle");
    label.setAttribute("class", "axis year-axis-label");
    label.textContent = String(tick);
    yearAxis.appendChild(label);
    YEAR_AXIS_LABELS.push({ el: label, y0: y, y1: y });
  }

  cohorts.forEach(function (entry) {
    var bounds = cohortBounds(entry[0]);
    var isSpan = bounds[1] > bounds[0];
    var y = yYear(bounds[0]) - cellH / 2;
    var h = yYear(bounds[1]) - yYear(bounds[0]) + cellH;
    var ordered = entry[1].slice().sort(sortYearStack);
    ordered.forEach(function (person, index) {
      var x = axisX + index * step;
      var rect = svgEl("rect");
      rect.setAttribute("x", x.toFixed(2));
      rect.setAttribute("y", y.toFixed(2));
      rect.setAttribute("width", cellW.toFixed(2));
      rect.setAttribute("height", Math.max(h, 1).toFixed(2));
      paintYearMark(rect, person);
      var hatchRect = null;
      if (isSpan) {
        hatchRect = svgEl("rect");
        hatchRect.setAttribute("x", x.toFixed(2));
        hatchRect.setAttribute("y", y.toFixed(2));
        hatchRect.setAttribute("width", cellW.toFixed(2));
        hatchRect.setAttribute("height", Math.max(h, 1).toFixed(2));
        hatchRect.setAttribute("fill", "url(#year-span-hatch)");
        hatchRect.setAttribute("opacity", "1");
        hatchRect.setAttribute("pointer-events", "none");
        hatchGroup.appendChild(hatchRect);
      }
      (person.series === "stalin" ? stalinGroup : leninGroup).appendChild(rect);
      YEAR_ASM.marks.push({
        el: rect,
        hatch: hatchRect,
        span: isSpan,
        vertical: true,
        x: x,
        y: y,
        w: cellW,
        h: Math.max(h, 1),
        yearT: (bounds[0] - minYear) / Math.max(1, maxYear - minYear),
        stack: index
      });
    });
  });

  svg.appendChild(stalinGroup);
  svg.appendChild(leninGroup);
  svg.appendChild(hatchGroup);
  host.appendChild(svg);
  YEAR_ASM.svg = svg;
  if (typeof mountYearAnnounceVertical === "function") {
    mountYearAnnounceVertical(svg, {
      yYear: yYear,
      size: cellH,
      xMouth: xMouth,
      xTipCol: spineX,
      labelX: labelX4a,
      axisRight: xMouth,
      labelRight: labelRight,
      frameLeft: announceLeft,
      tickStep: tickStep,
      minYear: minYear,
      maxYear: maxYear
    });
  }
  svg.appendChild(yearAxis);
}

syncYearsModeControls();
