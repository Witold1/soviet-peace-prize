var ANNOUNCE_EVENTS = [];
var ANNOUNCE_MARKS = [];

// Soft washes that sit with pink/teal without mimicking gender marks.
function announceSeriesFill(series) {
  if (series === "stalin") return "#c9a56e";       // ochre gold
  if (series === "lenin_peace") return "#a88bb8";  // plum
  return "#6d8fb5";                               // steel blue (not teal)
}

function announceSeriesTipFill(series) {
  if (series === "stalin") return "#8a6a2e";
  if (series === "lenin_peace") return "#5c3d6b";
  return "#3a5a7a";
}

function announceSeriesLabel(series) {
  if (series === "stalin") return t("series_stalin");
  if (series === "lenin_peace") return t("series_lenin_peace");
  return t("series_lenin");
}

function announceTipRadius(n) {
  return 2.4 + Math.sqrt(Math.max(1, n || 1)) * 3.1;
}

function announceEvents() {
  var seen = new Map();
  PEOPLE_SEEN.forEach(function (person) {
    var key = person.year + "\0" + (person.announced || "") + "\0" + person.series;
    var row = seen.get(key);
    if (!row) {
      row = {
        year: person.year,
        yearStart: person.yearStart,
        announced: person.announced || "",
        pravda: person.pravda || "",
        series: person.series,
        n: 0
      };
      seen.set(key, row);
    }
    row.n += 1;
    if (person.pravda && !row.pravda) row.pravda = person.pravda;
  });
  return Array.from(seen.values()).sort(function (a, b) {
    return a.yearStart - b.yearStart ||
      (a.announced || "").localeCompare(b.announced || "") ||
      a.year.localeCompare(b.year);
  });
}

function parseIsoDay(iso) {
  if (!iso || iso.length < 10) return null;
  var y = +iso.slice(0, 4);
  var m = +iso.slice(5, 7);
  var d = +iso.slice(8, 10);
  if (!y || !m || !d) return null;
  return Date.UTC(y, m - 1, d);
}

function dayToYear(ms) {
  if (ms == null) return null;
  var d = new Date(ms);
  var y = d.getUTCFullYear();
  var start = Date.UTC(y, 0, 1);
  var next = Date.UTC(y + 1, 0, 1);
  return y + (ms - start) / (next - start);
}

// Fig. 4 / top rail put cohort year Y on the Y tick (year as a label, not Jan 1).
// Map calendar days the same way: mid-year on the tick, so Dec sits before Y+1.
function announceDateYear(ms) {
  return dayToYear(ms) - 0.5;
}

function announceRibbonPathVertical(yTop, yBot, x0, yTip, x1) {
  if (yBot < yTop) {
    var swap = yTop;
    yTop = yBot;
    yBot = swap;
  }
  var run = x1 - x0;
  if (Math.abs(run) < 1) run = run < 0 ? -1 : 1;
  var c1 = x0 + run * 0.42;
  var c2 = x0 + run * 0.78;
  return "M" + x0.toFixed(2) + " " + yTop.toFixed(2) +
    " L" + x0.toFixed(2) + " " + yBot.toFixed(2) +
    " C" + c1.toFixed(2) + " " + yBot.toFixed(2) +
    " " + c2.toFixed(2) + " " + yTip.toFixed(2) +
    " " + x1.toFixed(2) + " " + yTip.toFixed(2) +
    " C" + c2.toFixed(2) + " " + yTip.toFixed(2) +
    " " + c1.toFixed(2) + " " + yTop.toFixed(2) +
    " " + x0.toFixed(2) + " " + yTop.toFixed(2) +
    " Z";
}

function announceRibbonPath(xLeft, xRight, y0, xTip, y1) {
  var h = y1 - y0;
  var c1 = y0 + h * 0.42;
  var c2 = y0 + h * 0.78;
  return "M" + xLeft.toFixed(2) + " " + y0.toFixed(2) +
    " L" + xRight.toFixed(2) + " " + y0.toFixed(2) +
    " C" + xRight.toFixed(2) + " " + c1.toFixed(2) +
    " " + xTip.toFixed(2) + " " + c2.toFixed(2) +
    " " + xTip.toFixed(2) + " " + y1.toFixed(2) +
    " C" + xTip.toFixed(2) + " " + c2.toFixed(2) +
    " " + xLeft.toFixed(2) + " " + c1.toFixed(2) +
    " " + xLeft.toFixed(2) + " " + y0.toFixed(2) +
    " Z";
}

function announceDiamondPoints(cx, cy, r) {
  return cx.toFixed(2) + "," + (cy - r).toFixed(2) + " " +
    (cx + r).toFixed(2) + "," + cy.toFixed(2) + " " +
    cx.toFixed(2) + "," + (cy + r).toFixed(2) + " " +
    (cx - r).toFixed(2) + "," + cy.toFixed(2);
}

function formatAnnounceDay(iso) {
  if (!iso || iso.length < 10) return "";
  var y = iso.slice(0, 4);
  var m = iso.slice(5, 7);
  var d = iso.slice(8, 10);
  if (lang === "ru") return d + "." + m + "." + y;
  return y + "-" + m + "-" + d;
}

function announceAriaLabel(ev) {
  var prize = shortYear(ev.year);
  var parts;
  if (lang === "ru") {
    parts = ["Премия за " + prize, announceSeriesLabel(ev.series)];
    if (ev.announced) parts.push("объявлена " + formatAnnounceDay(ev.announced));
    else parts.push("дата объявления не записана");
  } else {
    parts = ["Prize year " + prize, announceSeriesLabel(ev.series)];
    if (ev.announced) parts.push("announced " + formatAnnounceDay(ev.announced));
    else parts.push("announcement date not recorded");
  }
  parts.push(countNoun(ev.n, "person", "people", "человек", "человека", "человек"));
  return parts.join(" · ");
}

function fillAnnounceTip(ev) {
  var panel = document.getElementById("tip");
  if (!panel || !ev) return;
  panel.classList.remove("has-portrait");
  panel.replaceChildren();

  var name = document.createElement("div");
  name.className = "name";
  name.textContent = lang === "ru"
    ? ("Премия за " + shortYear(ev.year))
    : ("Prize year " + shortYear(ev.year));
  panel.appendChild(name);

  var series = document.createElement("div");
  series.className = "ru";
  series.textContent = announceSeriesLabel(ev.series);
  panel.appendChild(series);

  var announced = document.createElement("div");
  announced.className = "meta";
  if (ev.announced) {
    announced.textContent = lang === "ru"
      ? ("Объявлена " + formatAnnounceDay(ev.announced))
      : ("Announced " + formatAnnounceDay(ev.announced));
  } else {
    announced.textContent = lang === "ru"
      ? "Дата объявления не записана"
      : "Announcement date not recorded";
  }
  panel.appendChild(announced);

  if (ev.pravda) {
    var pravda = document.createElement("div");
    pravda.className = "meta";
    pravda.textContent = lang === "ru"
      ? ("«Правда» " + formatAnnounceDay(ev.pravda))
      : ("Pravda " + formatAnnounceDay(ev.pravda));
    panel.appendChild(pravda);
  }

  var count = document.createElement("div");
  count.className = "work";
  count.textContent = countNoun(ev.n, "person", "people", "человек", "человека", "человек");
  panel.appendChild(count);
}

function announceNestedDiamondSwatch() {
  // Nested ромбы, bottom tips aligned (like a size key without numbers).
  var svg = svgEl("svg");
  svg.setAttribute("class", "announce-size-swatch");
  svg.setAttribute("viewBox", "0 0 28 26");
  svg.setAttribute("width", "28");
  svg.setAttribute("height", "26");
  svg.setAttribute("aria-hidden", "true");
  var cx = 14;
  var bottom = 24;
  [11, 7, 4].forEach(function (r) {
    var cy = bottom - r;
    var poly = svgEl("polygon");
    poly.setAttribute("points", announceDiamondPoints(cx, cy, r));
    poly.setAttribute("class", "announce-size-swatch-mark");
    svg.appendChild(poly);
  });
  return svg;
}

function announceNestedRectSwatch() {
  // Nested bars, bottom edges aligned (cohort span width key, no numbers).
  var svg = svgEl("svg");
  svg.setAttribute("class", "announce-size-swatch");
  svg.setAttribute("viewBox", "0 0 28 16");
  svg.setAttribute("width", "28");
  svg.setAttribute("height", "16");
  svg.setAttribute("aria-hidden", "true");
  var bottom = 14;
  var h = 6;
  [24, 16, 8].forEach(function (w) {
    var rect = svgEl("rect");
    rect.setAttribute("x", ((28 - w) / 2).toFixed(2));
    rect.setAttribute("y", (bottom - h).toFixed(2));
    rect.setAttribute("width", String(w));
    rect.setAttribute("height", String(h));
    rect.setAttribute("rx", "1.5");
    rect.setAttribute("class", "announce-size-swatch-mark");
    svg.appendChild(rect);
  });
  return svg;
}

function syncAnnounceLegend() {
  var legend = document.getElementById("announce-legend");
  if (!legend) return;
  legend.replaceChildren();

  var prize = document.createElement("span");
  prize.appendChild(announceNestedRectSwatch());
  prize.appendChild(document.createTextNode(" "));
  var prizeLabel = document.createElement("span");
  prizeLabel.setAttribute("data-i18n", "announcePrize");
  prizeLabel.textContent = t("announcePrize");
  prize.appendChild(prizeLabel);
  legend.appendChild(prize);

  var date = document.createElement("span");
  date.appendChild(announceNestedDiamondSwatch());
  date.appendChild(document.createTextNode(" "));
  var dateLabel = document.createElement("span");
  dateLabel.setAttribute("data-i18n", "announceDate");
  dateLabel.textContent = t("announceDate");
  date.appendChild(dateLabel);
  legend.appendChild(date);
}

function appendAnnounceDualMark(layers, ev, index, layout) {
  var wash = announceSeriesFill(ev.series);
  var tipFill = announceSeriesTipFill(ev.series);
  var tipR = layout.tipR;

  var ribbon = svgEl("path");
  ribbon.setAttribute("class", "announce-link");
  ribbon.setAttribute("data-announce", String(index));
  ribbon.setAttribute("fill", wash);
  ribbon.setAttribute("stroke", "none");
  ribbon.setAttribute("d", announceRibbonPath(
    layout.xLeft, layout.xRight, layout.yAward, layout.xTip, layout.yAnnounce
  ));
  ribbon.setAttribute("aria-hidden", "true");
  layers.ribbons.appendChild(ribbon);

  var prize = svgEl("rect");
  prize.setAttribute("class", "announce-prize-mark");
  prize.setAttribute("data-announce", String(index));
  prize.setAttribute("x", layout.xLeft.toFixed(2));
  prize.setAttribute("y", (layout.yAward - 3.5).toFixed(2));
  prize.setAttribute("width", Math.max(layout.xRight - layout.xLeft, 4).toFixed(2));
  prize.setAttribute("height", "7");
  prize.setAttribute("rx", "2");
  prize.setAttribute("fill", tipFill);
  prize.setAttribute("aria-hidden", "true");
  layers.tips.appendChild(prize);

  var group = svgEl("g");
  group.setAttribute("class", "announce-hit");
  group.setAttribute("data-mark", "1");
  group.setAttribute("data-kind", "announce");
  group.setAttribute("data-announce", String(index));
  group.setAttribute("tabindex", "0");
  group.setAttribute("role", "img");
  group.setAttribute("aria-label", announceAriaLabel(ev));

  var hit = svgEl("rect");
  hit.setAttribute("class", "announce-hit-area");
  hit.setAttribute("fill", "transparent");
  var pad = 10;
  var minX = Math.min(layout.xLeft, layout.xRight, layout.xTip) - pad;
  var maxX = Math.max(layout.xLeft, layout.xRight, layout.xTip) + pad;
  hit.setAttribute("x", minX.toFixed(2));
  hit.setAttribute("y", (layout.yAward - pad).toFixed(2));
  hit.setAttribute("width", (maxX - minX).toFixed(2));
  hit.setAttribute("height", (layout.yAnnounce - layout.yAward + tipR + pad * 2).toFixed(2));
  group.appendChild(hit);

  var tip = svgEl("polygon");
  tip.setAttribute("class", "announce-date-mark");
  tip.setAttribute("points", announceDiamondPoints(layout.xTip, layout.yAnnounce, tipR));
  tip.setAttribute("aria-hidden", "true");
  if (layout.missing) {
    tip.setAttribute("fill", "none");
    tip.setAttribute("stroke", tipFill);
    tip.setAttribute("stroke-width", "1.5");
    tip.setAttribute("stroke-dasharray", "2 2");
  } else {
    tip.setAttribute("fill", tipFill);
    tip.setAttribute("stroke", "#fff");
    tip.setAttribute("stroke-width", "1");
  }
  group.appendChild(tip);
  layers.tips.appendChild(group);

  ANNOUNCE_MARKS.push({ group: group, ribbon: ribbon, tip: tip, prize: prize });
}

function drawAnnounceRail(svg, x0, x1, y) {
  var line = svgEl("line");
  line.setAttribute("x1", x0);
  line.setAttribute("x2", x1);
  line.setAttribute("y1", y);
  line.setAttribute("y2", y);
  line.setAttribute("class", "axis-line");
  svg.appendChild(line);
}

// Same tick cadence as Fig. 4; labels sit outside the ribbon band.
function drawAnnounceYearTicks(svg, xYear, y, minYear, maxYear, side) {
  var tickDir = side === "above" ? -5 : 5;
  var labelY = side === "above" ? y - 10 : y + 18;
  for (var tick = minYear; tick <= maxYear; tick += 5) {
    var x = xYear(tick);
    var tickLine = svgEl("line");
    tickLine.setAttribute("x1", x);
    tickLine.setAttribute("x2", x);
    tickLine.setAttribute("y1", y);
    tickLine.setAttribute("y2", y + tickDir);
    tickLine.setAttribute("class", "axis-line");
    svg.appendChild(tickLine);
    var label = svgEl("text");
    label.setAttribute("x", x);
    label.setAttribute("y", labelY);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "axis");
    label.textContent = String(tick);
    svg.appendChild(label);
  }
}

function mountYearAnnounce(svg, geom) {
  if (!svg || !geom || !YEAR_ASM) return;
  ANNOUNCE_EVENTS = announceEvents();
  ANNOUNCE_MARKS = [];
  YEAR_ASM.ribbons = [];
  if (typeof syncAnnounceLegend === "function") syncAnnounceLegend();

  var y0 = geom.yFlow;
  var y1 = geom.yAnnounce;
  var xYear = geom.xYear;
  var size = geom.size;

  var lower = svgEl("g");
  lower.setAttribute("class", "announce-marks");
  lower.style.opacity = "0";
  lower.style.pointerEvents = "none";
  lower.setAttribute("aria-hidden", "true");

  var rail = svgEl("g");
  rail.setAttribute("class", "year-announce-rail");
  drawAnnounceRail(rail, geom.padL, geom.padL + geom.plotW, y1);
  drawAnnounceYearTicks(rail, xYear, y1, geom.minYear, geom.maxYear, "below");

  var ribbons = svgEl("g");
  ribbons.setAttribute("class", "announce-ribbons");
  var tips = svgEl("g");
  tips.setAttribute("class", "announce-tips");

  lower.appendChild(rail);
  lower.appendChild(ribbons);
  lower.appendChild(tips);
  svg.appendChild(lower);

  ANNOUNCE_EVENTS.forEach(function (ev, index) {
    var bounds = cohortBounds(ev.year);
    var mid = (bounds[0] + bounds[1]) / 2;
    var xL0 = xYear(mid) - size / 2;
    var xR0 = xL0 + size;
    var xL1 = xYear(bounds[0]) - size / 2;
    var xR1 = xYear(bounds[1]) + size / 2;
    var announcedMs = parseIsoDay(ev.announced);
    var missing = announcedMs == null;
    var xTip = missing ? (xL1 + xR1) / 2 : xYear(announceDateYear(announcedMs));
    var tipR = announceTipRadius(ev.n);
    var wash = announceSeriesFill(ev.series);
    var tipFill = announceSeriesTipFill(ev.series);

    var ribbon = svgEl("path");
    ribbon.setAttribute("class", "announce-link");
    ribbon.setAttribute("data-announce", String(index));
    ribbon.setAttribute("fill", wash);
    ribbon.setAttribute("stroke", "none");
    ribbon.setAttribute("aria-hidden", "true");
    ribbons.appendChild(ribbon);

    var prize = svgEl("rect");
    prize.setAttribute("class", "announce-prize-mark");
    prize.setAttribute("data-announce", String(index));
    prize.setAttribute("x", xL0.toFixed(2));
    prize.setAttribute("y", (y0 - 3.5).toFixed(2));
    prize.setAttribute("width", Math.max(xR0 - xL0, 4).toFixed(2));
    prize.setAttribute("height", "7");
    prize.setAttribute("rx", "2");
    prize.setAttribute("fill", tipFill);
    prize.setAttribute("aria-hidden", "true");
    ribbons.appendChild(prize);

    var group = svgEl("g");
    group.setAttribute("class", "announce-hit");
    group.setAttribute("data-mark", "1");
    group.setAttribute("data-kind", "announce");
    group.setAttribute("data-announce", String(index));
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "img");
    group.setAttribute("aria-label", announceAriaLabel(ev));

    var hit = svgEl("rect");
    hit.setAttribute("class", "announce-hit-area");
    hit.setAttribute("fill", "transparent");
    group.appendChild(hit);

    var tip = svgEl("polygon");
    tip.setAttribute("class", "announce-date-mark");
    tip.setAttribute("aria-hidden", "true");
    if (missing) {
      tip.setAttribute("fill", "none");
      tip.setAttribute("stroke", tipFill);
      tip.setAttribute("stroke-width", "1.5");
      tip.setAttribute("stroke-dasharray", "2 2");
    } else {
      tip.setAttribute("fill", tipFill);
      tip.setAttribute("stroke", "#fff");
      tip.setAttribute("stroke-width", "1");
    }
    group.appendChild(tip);
    tips.appendChild(group);

    YEAR_ASM.ribbons.push({
      path: ribbon,
      prize: prize,
      tip: tip,
      hit: hit,
      xL0: xL0,
      xR0: xR0,
      xL1: xL1,
      xR1: xR1,
      xTip: xTip,
      y0: y0,
      y1: y1,
      tipR: tipR
    });
    ANNOUNCE_MARKS.push({ group: group, ribbon: ribbon, tip: tip, prize: prize });
  });

  YEAR_ASM.lower = lower;
  mountYearNotes(svg, function (note) {
    return {
      x: xYear(note.year),
      y: note.gap ? y1 - 36 : (y0 + y1) / 2 + 18
    };
  });
}

function mountYearAnnounceVertical(svg, geom) {
  if (!svg || !geom || !YEAR_ASM) return;
  ANNOUNCE_EVENTS = announceEvents();
  ANNOUNCE_MARKS = [];
  YEAR_ASM.ribbons = [];
  if (typeof syncAnnounceLegend === "function") syncAnnounceLegend();

  var yYear = geom.yYear;
  var size = geom.size;
  var x0 = geom.xMouth;
  var x1 = geom.xTipCol;

  var lower = svgEl("g");
  lower.setAttribute("class", "announce-marks");
  lower.style.opacity = "0";
  lower.style.pointerEvents = "none";
  lower.setAttribute("aria-hidden", "true");

  var rail = svgEl("g");
  rail.setAttribute("class", "year-announce-rail");
  var tickStep = geom.tickStep || 5;
  function addYearSpine(x, tickOut, labelX, anchor) {
    var spine = svgEl("line");
    spine.setAttribute("x1", x);
    spine.setAttribute("x2", x);
    spine.setAttribute("y1", yYear(geom.minYear));
    spine.setAttribute("y2", yYear(geom.maxYear));
    spine.setAttribute("class", "axis-line");
    rail.appendChild(spine);
    for (var tick = geom.minYear; tick <= geom.maxYear; tick += tickStep) {
      var yTick = yYear(tick);
      var tickLine = svgEl("line");
      tickLine.setAttribute("x1", x);
      tickLine.setAttribute("x2", x + tickOut);
      tickLine.setAttribute("y1", yTick);
      tickLine.setAttribute("y2", yTick);
      tickLine.setAttribute("class", "axis-line");
      rail.appendChild(tickLine);
      var lab = svgEl("text");
      lab.setAttribute("x", labelX);
      lab.setAttribute("y", yTick);
      lab.setAttribute("text-anchor", anchor);
      lab.setAttribute("dominant-baseline", "middle");
      lab.setAttribute("class", "axis");
      lab.textContent = String(tick);
      rail.appendChild(lab);
    }
  }
  var pointingLeft = x1 < x0;
  var leftLabel = geom.labelX != null ? geom.labelX : (pointingLeft ? x1 - 8 : x1 + 10);
  addYearSpine(x1, pointingLeft ? -5 : 5, leftLabel, pointingLeft || geom.labelX != null ? "end" : "start");
  if (geom.axisRight != null && geom.labelRight != null) {
    addYearSpine(geom.axisRight, 5, geom.labelRight, "start");
  }

  var ribbons = svgEl("g");
  ribbons.setAttribute("class", "announce-ribbons");
  var tips = svgEl("g");
  tips.setAttribute("class", "announce-tips");

  lower.appendChild(rail);
  lower.appendChild(ribbons);
  lower.appendChild(tips);
  svg.appendChild(lower);

  ANNOUNCE_EVENTS.forEach(function (ev, index) {
    var bounds = cohortBounds(ev.year);
    var mid = (bounds[0] + bounds[1]) / 2;
    var yL0 = yYear(mid) - size / 2;
    var yR0 = yL0 + size;
    var yL1 = yYear(bounds[0]) - size / 2;
    var yR1 = yYear(bounds[1]) + size / 2;
    var announcedMs = parseIsoDay(ev.announced);
    var missing = announcedMs == null;
    var yTip = missing ? yYear(mid) : yYear(announceDateYear(announcedMs));
    var tipR = announceTipRadius(ev.n);
    var wash = announceSeriesFill(ev.series);
    var tipFill = announceSeriesTipFill(ev.series);

    var ribbon = svgEl("path");
    ribbon.setAttribute("class", "announce-link");
    ribbon.setAttribute("data-announce", String(index));
    ribbon.setAttribute("fill", wash);
    ribbon.setAttribute("stroke", "none");
    ribbon.setAttribute("aria-hidden", "true");
    ribbons.appendChild(ribbon);

    var prize = svgEl("rect");
    prize.setAttribute("class", "announce-prize-mark");
    prize.setAttribute("data-announce", String(index));
    prize.setAttribute("x", (x0 - 3.5).toFixed(2));
    prize.setAttribute("y", yL0.toFixed(2));
    prize.setAttribute("width", "7");
    prize.setAttribute("height", Math.max(yR0 - yL0, 4).toFixed(2));
    prize.setAttribute("rx", "2");
    prize.setAttribute("fill", tipFill);
    prize.setAttribute("aria-hidden", "true");
    ribbons.appendChild(prize);

    var group = svgEl("g");
    group.setAttribute("class", "announce-hit");
    group.setAttribute("data-mark", "1");
    group.setAttribute("data-kind", "announce");
    group.setAttribute("data-announce", String(index));
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "img");
    group.setAttribute("aria-label", announceAriaLabel(ev));

    var hit = svgEl("rect");
    hit.setAttribute("class", "announce-hit-area");
    hit.setAttribute("fill", "transparent");
    group.appendChild(hit);

    var tip = svgEl("polygon");
    tip.setAttribute("class", "announce-date-mark");
    tip.setAttribute("aria-hidden", "true");
    if (missing) {
      tip.setAttribute("fill", "none");
      tip.setAttribute("stroke", tipFill);
      tip.setAttribute("stroke-width", "1.5");
      tip.setAttribute("stroke-dasharray", "2 2");
    } else {
      tip.setAttribute("fill", tipFill);
      tip.setAttribute("stroke", "#fff");
      tip.setAttribute("stroke-width", "1");
    }
    group.appendChild(tip);
    tips.appendChild(group);

    YEAR_ASM.ribbons.push({
      vertical: true,
      path: ribbon,
      prize: prize,
      tip: tip,
      hit: hit,
      yL0: yL0,
      yR0: yR0,
      yL1: yL1,
      yR1: yR1,
      x0: x0,
      x1: x1,
      yTip: yTip,
      tipR: tipR
    });
    ANNOUNCE_MARKS.push({ group: group, ribbon: ribbon, tip: tip, prize: prize });
  });

  YEAR_ASM.lower = lower;
  var noteX = x0 + (x1 - x0) * 0.46;
  var maxR = 0;
  ANNOUNCE_EVENTS.forEach(function (ev) {
    var r = announceTipRadius(ev.n);
    if (r > maxR) maxR = r;
  });
  var gapX = x1 + maxR + 18;
  mountYearNotes(svg, function (note) {
    return {
      x: note.gap ? gapX : noteX,
      y: yYear(note.year) + (note.gap ? 4 : 18),
      rotate: true
    };
  });
}

function announceNoteDefs() {
  return [
    { year: 1953.0, label: "announceNoteLabelAnnual" },
    { year: 1956.8, label: "announceNoteLabelRename", gap: true },
    { year: 1963.5, label: "announceNoteLabelAnnual" },
    { year: 1974.0, label: "announceNoteLabelBiennial" },
    { year: 1981.0, label: "announceNoteLabelGap3", gap: true },
    { year: 1988.5, label: "announceNoteLabelPerestroika", gap: true }
  ];
}

function mountYearNotes(svg, place) {
  if (!svg || !YEAR_ASM || typeof place !== "function") return;
  var layer = svgEl("g");
  layer.setAttribute("class", "announce-notes");
  layer.setAttribute("pointer-events", "none");
  YEAR_ASM.noteList = announceNoteDefs().map(function (note) {
    var pos = place(note);
    var group = svgEl("g");
    group.setAttribute("class", "announce-note");
    group.style.opacity = "0";
    var text = svgEl("text");
    text.setAttribute("x", pos.x.toFixed(2));
    text.setAttribute("y", pos.y.toFixed(2));
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("class", "announce-note-label");
    text.setAttribute("data-i18n", note.label);
    text.textContent = t(note.label);
    if (pos.rotate) {
      group.setAttribute("transform", "rotate(90 " + pos.x.toFixed(2) + " " + pos.y.toFixed(2) + ")");
    }
    group.appendChild(text);
    layer.appendChild(group);
    return group;
  });
  svg.appendChild(layer);
  spreadYearNotes(YEAR_ASM.noteList, svg);
  frameYearNotes(YEAR_ASM.noteList);
}

function frameYearNotes(list) {
  if (!list) return;
  list.forEach(function (group) {
    var text = group.querySelector("text");
    if (!text) return;
    var box = text.getBBox();
    var frame = svgEl("rect");
    frame.setAttribute("class", "announce-note-frame");
    frame.setAttribute("x", (box.x - 5).toFixed(2));
    frame.setAttribute("y", (box.y - 3).toFixed(2));
    frame.setAttribute("width", (box.width + 10).toFixed(2));
    frame.setAttribute("height", (box.height + 6).toFixed(2));
    frame.setAttribute("rx", "2");
    frame.style.opacity = "0";
    group.insertBefore(frame, text);
  });
}

function spreadYearNotes(list, svg) {
  if (!list || list.length < 2 || !svg) return;
  var items = list.map(function (group) {
    var text = group.querySelector("text");
    var box = text.getBBox();
    var rotated = !!group.getAttribute("transform");
    return {
      group: group,
      text: text,
      x: parseFloat(text.getAttribute("x")),
      y: parseFloat(text.getAttribute("y")),
      halfX: (rotated ? box.height : box.width) / 2,
      halfY: (rotated ? box.width : box.height) / 2 + 4,
      rotated: rotated
    };
  });
  for (var pass = 0; pass < items.length; pass++) {
    var moved = false;
    for (var i = 0; i < items.length; i++) {
      for (var j = i + 1; j < items.length; j++) {
        var a = items[i];
        var b = items[j];
        if (Math.abs(a.x - b.x) >= a.halfX + b.halfX) continue;
        var yNeed = a.halfY + b.halfY;
        var yGap = Math.abs(b.y - a.y);
        if (yGap >= yNeed) continue;
        var push = (yNeed - yGap) / 2;
        if (b.y >= a.y) {
          a.y -= push;
          b.y += push;
        } else {
          b.y -= push;
          a.y += push;
        }
        moved = true;
      }
    }
    if (!moved) break;
  }
  var vb = svg.viewBox && svg.viewBox.baseVal;
  if (vb && vb.height) {
    var top = Infinity;
    var bot = -Infinity;
    items.forEach(function (item) {
      top = Math.min(top, item.y - item.halfY);
      bot = Math.max(bot, item.y + item.halfY);
    });
    var shift = 0;
    if (top < 4) shift = 4 - top;
    if (bot + shift > vb.height - 4) shift -= (bot + shift) - (vb.height - 4);
    if (shift) items.forEach(function (item) { item.y += shift; });
  }
  items.forEach(function (item) {
    item.text.setAttribute("y", item.y.toFixed(2));
    if (item.rotated) {
      item.group.setAttribute("transform", "rotate(90 " + item.x.toFixed(2) + " " + item.y.toFixed(2) + ")");
    }
  });
}

function renderAnnounceChart() {
  if (typeof syncAnnounceLegend === "function") syncAnnounceLegend();
  var source = document.getElementById("announce-source");
  if (source) {
    source.setAttribute("data-i18n", "srcAnnounce");
    source.textContent = t("srcAnnounce");
  }
  var cap = document.getElementById("cap-announce");
  if (cap) {
    cap.setAttribute("data-i18n", "capAnnounce");
    cap.textContent = t("capAnnounce");
  }
  if (document.querySelector("#year-chart .announce-marks")) return;
  var host = document.getElementById("announce-chart");
  if (!host || host.namespaceURI === "http://www.w3.org/2000/svg") return;
  host.replaceChildren();
  ANNOUNCE_EVENTS = announceEvents();
  ANNOUNCE_MARKS = [];
  syncAnnounceLegend();

  var source = document.getElementById("announce-source");
  if (source) {
    source.setAttribute("data-i18n", "srcAnnounce");
    source.textContent = t("srcAnnounce");
  }
  var cap = document.getElementById("cap-announce");
  if (cap) {
    cap.setAttribute("data-i18n", "capAnnounce");
    cap.textContent = t("capAnnounce");
  }

  // Match Fig. 4 timeline metrics so award marks line up with the year columns.
  var minYear = 1950;
  var maxYear = 1990;
  var plotW = 960;
  var padL = 20;
  var padR = 16;
  var size = 18;
  var padT = 32;
  var gap = 168;
  var padB = 36;
  var yAward = padT;
  var yAnnounce = yAward + gap;
  var width = padL + plotW + padR;
  var height = yAnnounce + padB;

  function xYear(year) {
    return padL + (year - minYear) / (maxYear - minYear) * plotW;
  }

  var svg = svgEl("svg");
  svg.setAttribute("viewBox", "0 0 " + width + " " + height);
  svg.setAttribute("class", "wide");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", t("announceAria"));

  drawAnnounceRail(svg, padL, padL + plotW, yAward);
  drawAnnounceYearTicks(svg, xYear, yAward, minYear, maxYear, "above");
  drawAnnounceRail(svg, padL, padL + plotW, yAnnounce);
  drawAnnounceYearTicks(svg, xYear, yAnnounce, minYear, maxYear, "below");

  var ribbons = svgEl("g");
  ribbons.setAttribute("class", "announce-ribbons");
  var tips = svgEl("g");
  tips.setAttribute("class", "announce-tips");
  svg.appendChild(ribbons);
  svg.appendChild(tips);
  var layers = { ribbons: ribbons, tips: tips };

  ANNOUNCE_EVENTS.forEach(function (ev, index) {
    var bounds = cohortBounds(ev.year);
    // Same left/right as Fig. 4 stretched cohort bars.
    var xLeft = xYear(bounds[0]) - size / 2;
    var xRight = xYear(bounds[1]) + size / 2;
    var announcedMs = parseIsoDay(ev.announced);
    var missing = announcedMs == null;
    var xTip = missing ? (xLeft + xRight) / 2 : xYear(announceDateYear(announcedMs));
    appendAnnounceDualMark(layers, ev, index, {
      xLeft: xLeft,
      xRight: xRight,
      xTip: xTip,
      yAward: yAward,
      yAnnounce: yAnnounce,
      tipR: announceTipRadius(ev.n),
      missing: missing
    });
  });

  host.appendChild(svg);
  centerAnnounceChartScroll();
}

function centerAnnounceChartScroll() {
  // Wide chart starts at the left (1950). The narrow chart follows the step:
  // columns on the right, announcement ribbons on the left.
  var chart = document.getElementById("year-chart");
  if (!chart) return;
  requestAnimationFrame(function () {
    if (!chart.querySelector("svg.is-vertical")) chart.scrollLeft = 0;
  });
}

