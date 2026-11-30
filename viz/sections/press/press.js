var pressRows = [];
var pressEvents = [];
var pressTravel = 0;
var pressStep = 96;
var pressCurrent = null;
var pressRainColsLast = 0;
var pressScrubbing = false;

function pressReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pressIssue(iso) {
  var origin = Date.UTC(1949, 11, 18);
  var parts = iso.split("-");
  var year = +parts[0];
  var month = +parts[1];
  var day = +parts[2];
  var utc = Date.UTC(year, month - 1, day);
  var yearStart = Date.UTC(year, 0, 1);
  var delta = Math.round((utc - origin) / 86400000);
  var monthsRu = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  var monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var n = Math.round((utc - yearStart) / 86400000) + 1;
  var serial = 11459 + delta;
  var edition = n + " (" + serial + ")";
  if (lang === "ru") {
    return {
      before: "Правда, ",
      date: day + " " + monthsRu[month - 1] + " " + year + " г.",
      after: ", № " + edition
    };
  }
  return {
    before: "Pravda, ",
    date: monthsEn[month - 1] + " " + day + ", " + year,
    after: ", no. " + edition
  };
}

function syncIssue(iso) {
  var issue = document.getElementById("press-issue");
  if (!issue || !iso) return;
  if (issue.dataset.iso === iso && issue.dataset.lang === lang) return;
  issue.dataset.iso = iso;
  issue.dataset.lang = lang;
  var parts = pressIssue(iso);
  issue.textContent = "";
  issue.appendChild(document.createTextNode(parts.before));
  var date = document.createElement("span");
  date.className = "press-issue-date";
  date.textContent = parts.date;
  issue.appendChild(date);
  issue.appendChild(document.createTextNode(parts.after));
}

function releaseDecree() {
  // The founding decree is the next figure, not a fade inside this one.
  var decree = document.getElementById("decree-1949");
  var section = document.getElementById("prize");
  if (!decree || !section) return;
  decree.classList.remove("is-awaiting", "is-front");
  decree.style.transform = "";
  decree.style.pointerEvents = "";
  var loupe = decree.querySelector(".ukaz-loupe");
  var quote = decree.querySelector(".ukaz");
  if (loupe) {
    loupe.classList.remove("is-scrub");
    loupe.style.removeProperty("--zoom");
  }
  if (quote) quote.classList.remove("is-zoomed");
  // The decree lives in its own section. Only put it back if an older
  // layout had parked the node inside the Fig. 2 stage.
  if (section && decree.closest(".press-stage")) {
    section.insertAdjacentElement("afterend", decree);
  }
}

function pressLineText(item) {
  return lang === "ru" ? item.ru : item.en;
}

var PRESS_RAIN_YEARS = [1945, 1946, 1947, 1948, 1949, 1950];

function pressYearFromIso(iso) {
  if (!iso) return null;
  var year = +String(iso).slice(0, 4);
  if (PRESS_RAIN_YEARS.indexOf(year) === -1) return null;
  return year;
}

function pressUtcFromIso(iso) {
  if (!iso) return null;
  var parts = String(iso).split("-");
  if (parts.length < 3) return null;
  return Date.UTC(+parts[0], +parts[1] - 1, +parts[2]);
}

function pressRainByYear(items) {
  var buckets = {};
  var orphans = [];
  var seen = {};
  PRESS_RAIN_YEARS.forEach(function (year) {
    buckets[year] = [];
  });
  function add(ru, en, isHot, iso) {
    var key = (isHot ? "h:" : "o:") + ru + "\0" + en;
    if (seen[key]) return;
    seen[key] = true;
    var year = pressYearFromIso(iso);
    var row = {
      ru: ru,
      en: en,
      hot: !!isHot,
      year: year,
      iso: iso || null,
      utc: pressUtcFromIso(iso)
    };
    if (year) buckets[year].push(row);
    else orphans.push(row);
  }
  items.forEach(function (item) {
    add(item.ru, item.en, !!(item.instability || item.prize), item.iso || null);
  });
  // Full ordinary corpus as undated filler (bypass seen) so year columns stay wall-dense.
  if (typeof PRESS_ORDINARY !== "undefined") {
    PRESS_ORDINARY.forEach(function (pair) {
      orphans.push({
        ru: pair[0],
        en: pair[1],
        hot: false,
        year: null,
        iso: null,
        utc: null
      });
    });
  }
  // Year columns keep their dated/hot lines, but undated wire copy is reused in
  // every year so the wall stays dense (splitting orphans 6 ways thinned it out).
  PRESS_RAIN_YEARS.forEach(function (year) {
    orphans.forEach(function (row, index) {
      var day = Math.round(((index + 1) / (orphans.length + 1)) * 364);
      buckets[year].push({
        ru: row.ru,
        en: row.en,
        hot: false,
        year: year,
        iso: null,
        utc: Date.UTC(year, 0, 1) + day * 86400000
      });
    });
    buckets[year].sort(function (a, b) {
      var left = a.utc == null ? Number.POSITIVE_INFINITY : a.utc;
      var right = b.utc == null ? Number.POSITIVE_INFINITY : b.utc;
      if (left !== right) return left - right;
      if (a.hot !== b.hot) return a.hot ? 1 : -1;
      return (a.ru || "").localeCompare(b.ru || "");
    });
  });
  return buckets;
}

function pressRainColumnCount() {
  // One column per year, 1945-1950.
  return PRESS_RAIN_YEARS.length;
}

function pressMarkJitter(line) {
  line.dataset.mark = String(1 + Math.floor(Math.random() * 4));
  // Most instability lines get a hand underline; a few stay marker-only.
  if (Math.random() < 0.82) line.dataset.underline = "1";
  else delete line.dataset.underline;
  // Per-line marks: vary wash, curve weight, and inset without stretching one blob.
  line.style.setProperty("--mark-alpha", (0.66 + Math.random() * 0.28).toFixed(2));
  line.style.setProperty("--mark-line", (0.38 + Math.random() * 0.4).toFixed(2));
  line.style.setProperty("--mark-pad-x", (0.06 + Math.random() * 0.22).toFixed(2) + "em");
  line.style.setProperty("--mark-pad-y", (0.02 + Math.random() * 0.1).toFixed(2) + "em");
  line.style.setProperty("--mark-tilt", (Math.random() * 2.4 - 1.2).toFixed(2) + "deg");
  line.style.setProperty("--mark-shift", (Math.random() * 18 - 9).toFixed(1) + "%");
  line.style.setProperty("--mark-wash-h", (78 + Math.random() * 28).toFixed(1) + "%");
  line.style.setProperty("--mark-curve-h", (0.3 + Math.random() * 0.28).toFixed(2) + "em");
  line.style.setProperty("--mark-curve-w", (102 + Math.random() * 16).toFixed(1) + "%");
  line.style.setProperty("--mark-curve-y", (88 + Math.random() * 14).toFixed(1) + "%");
}

function renderPressRain(byYear) {
  var rain = document.getElementById("press-rain");
  var frame = document.getElementById("press-frame");
  if (!rain || !frame) return;
  var cols = pressRainColumnCount();
  pressRainColsLast = cols;
  rain.textContent = "";
  if (!byYear) return;
  PRESS_RAIN_YEARS.forEach(function (year, col) {
    var pool = byYear[year] || [];
    var column = document.createElement("div");
    column.className = "press-rain-col";
    column.dataset.year = String(year);
    var label = document.createElement("span");
    label.className = "press-rain-year";
    label.textContent = String(year);
    column.appendChild(label);
    var view = document.createElement("div");
    view.className = "press-rain-view";
    var stack = document.createElement("div");
    stack.className = "press-rain-stack";
    stack.style.setProperty("--rain-dur", "28s");
    if (!pool.length) {
      view.appendChild(stack);
      column.appendChild(view);
      rain.appendChild(column);
      return;
    }
    var lines = pool.slice();
    // Repeat until the column feels like a wall, not a short list.
    while (lines.length < 48) lines = lines.concat(pool);
    function appendPass(pass) {
      pass.forEach(function (item) {
        var line = document.createElement("span");
        line.className = "press-rain-line" + (item.hot ? " is-hot" : "");
        line.dataset.ru = item.ru;
        line.dataset.en = item.en;
        line.dataset.year = String(year);
        if (item.iso) line.dataset.iso = item.iso;
        if (item.hot) {
          var mark = document.createElement("span");
          mark.className = "press-rain-mark";
          mark.textContent = pressLineText(item);
          line.appendChild(mark);
          pressMarkJitter(line);
        } else {
          line.textContent = pressLineText(item);
        }
        stack.appendChild(line);
      });
    }
    appendPass(lines);
    appendPass(lines);
    view.appendChild(stack);
    column.appendChild(view);
    rain.appendChild(column);
  });
  bindPressRainClicks();
}

function bindPressRainClicks() {
  var rain = document.getElementById("press-rain");
  if (!rain || rain.dataset.clickBound === "1") return;
  rain.dataset.clickBound = "1";
  rain.addEventListener("click", function (event) {
    if (!document.documentElement.hasAttribute("data-dev-press-click")) return;
    var line = event.target.closest(".press-rain-line.is-hot");
    if (!line || !rain.contains(line)) return;
    pressJumpToTitle(line.dataset.ru, line.dataset.iso);
  });
}

function pressJumpToTitle(ru, iso) {
  if (!ru) return;
  var index = -1;
  var i;
  for (i = 0; i < pressEvents.length; i++) {
    if (pressEvents[i].dataset.ru === ru) {
      index = i;
      break;
    }
  }
  if (index >= 0) {
    var section = document.getElementById("prize");
    if (!section) return;
    var target = index * pressStep + pressStep * 0.45;
    var top = window.scrollY + section.getBoundingClientRect().top + target - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    return;
  }
  // Wall-only titles (e.g. Korea): update the issue line without a foreground zoom.
  if (iso) syncIssue(iso);
  document.querySelectorAll(".press-rain-line.is-hot").forEach(function (line) {
    line.classList.toggle("is-live", line.dataset.ru === ru);
  });
}

function renderPress() {
  releaseDecree();
  var list = document.getElementById("press-list");
  var frame = document.getElementById("press-frame");
  if (!list || !frame || typeof buildPressSample !== "function") return;
  var items = buildPressSample();
  var rainPool = pressRainByYear(items);
  list.textContent = "";
  pressRows = [];
  items.forEach(function (item) {
    // Aside lines (e.g. Korea) stay in the year wall only - no foreground zoom.
    if ((!item.instability && !item.prize) || item.aside) return;
    var line = document.createElement("li");
    var text = pressLineText(item);
    line.className = "press-line"
      + (item.filler ? " is-filler" : "")
      + (item.instability ? " is-instability" : "")
      + (item.prize ? " is-prize" : "");
    if (item.prize) line.id = "press-prize";
    line.dataset.iso = item.iso;
    line.dataset.ru = item.ru;
    line.dataset.en = item.en;
    line.textContent = text;
    list.appendChild(line);
    pressRows.push(line);
  });
  renderPressRain(rainPool);
  pressEvents = redEvents();
  pressCurrent = null;
  layoutPress();
  syncPress();
}

function pressStepSize() {
  // One instability headline per slice, long enough to land on with a scroll.
  var view = window.innerHeight || 800;
  return Math.max(96, Math.round(view * 0.28));
}

function pressTail() {
  // Hold the last instability line so it can be read before the decree figure.
  return pressStep;
}

function layoutPress() {
  var section = document.getElementById("prize");
  var pin = document.getElementById("press-pin");
  var reel = document.getElementById("press-reel");
  var frame = document.getElementById("press-frame");
  if (!section || !pin || !reel || !frame) return;
  releaseDecree();
  clearFade(frame);
  var cols = pressRainColumnCount();
  if (cols !== pressRainColsLast && typeof buildPressSample === "function") {
    renderPressRain(pressRainByYear(buildPressSample()));
  }
  if (pressReduced()) {
    section.style.height = "";
    reel.style.transform = "";
    return;
  }
  reel.style.transform = "none";
  pressEvents = redEvents();
  pressStep = pressStepSize();
  pressTravel = pressEvents.length * pressStep + (pressEvents.length ? pressTail() : 0);
  buildPressScrub();
  section.style.height = (pin.offsetHeight + pressTravel) + "px";
}

function redEvents() {
  return pressRows.filter(function (row) {
    return row.classList.contains("is-instability") || row.classList.contains("is-prize");
  });
}


function syncPress() {
  var section = document.getElementById("prize");
  var frame = document.getElementById("press-frame");
  var reel = document.getElementById("press-reel");
  if (!section || !frame || !reel || !pressRows.length) return;
  if (pressReduced()) {
    var resting = pressEvents[0];
    markInstability(resting);
    syncIssue(resting ? resting.dataset.iso : pressRows[0].dataset.iso);
    return;
  }
  var passed = Math.min(pressTravel, Math.max(0, 16 - section.getBoundingClientRect().top));
  var index = 0;
  if (pressEvents.length) {
    index = Math.min(pressEvents.length - 1, Math.floor(passed / pressStep));
  }
  var currentEvent = pressEvents[index] || null;
  markInstability(currentEvent);
  syncIssue(currentEvent ? currentEvent.dataset.iso : pressRows[0].dataset.iso);
  paintPressScrub(pressTravel ? passed / pressTravel : 0);
}

function pressSegments() {
  if (!pressEvents.length) return 0;
  return pressEvents.length + (pressTail() ? 1 : 0);
}

function buildPressScrub() {
  var host = document.getElementById("press-scrub-marks");
  var scrub = document.getElementById("press-scrub");
  if (!host || !scrub) return;
  var segments = pressSegments();
  if (host.dataset.segments !== String(segments)) {
    host.dataset.segments = String(segments);
    host.replaceChildren();
    var i;
    for (i = 0; i <= segments; i++) {
      var mark = document.createElement("span");
      mark.className = "press-scrub-mark";
      mark.style.left = (segments ? (i / segments) * 100 : 0).toFixed(2) + "%";
      host.appendChild(mark);
    }
  }
  var input = document.getElementById("press-scrub-input");
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("pointerdown", function () { pressScrubbing = true; });
    input.addEventListener("input", onPressScrubInput);
    input.addEventListener("change", onPressScrubEnd);
    input.addEventListener("pointerup", onPressScrubEnd);
    input.addEventListener("keyup", onPressScrubEnd);
  }
}

function pressScrollToProgress(p) {
  var section = document.getElementById("prize");
  if (!section || !pressTravel) return;
  p = Math.max(0, Math.min(1, p));
  var wantTop = 16 - p * pressTravel;
  var dy = section.getBoundingClientRect().top - wantTop;
  if (Math.abs(dy) > 0.5) window.scrollBy(0, dy);
  syncPress();
}

function onPressScrubInput() {
  var input = document.getElementById("press-scrub-input");
  var scrub = document.getElementById("press-scrub");
  if (!input) return;
  pressScrubbing = true;
  if (scrub) scrub.classList.add("is-scrubbing");
  var p = Math.max(0, Math.min(1, Number(input.value) / 1000));
  if (scrub) scrub.style.setProperty("--press-t", (p * 100).toFixed(2) + "%");
  pressScrollToProgress(p);
}

function onPressScrubEnd() {
  var scrub = document.getElementById("press-scrub");
  pressScrubbing = false;
  if (scrub) scrub.classList.remove("is-scrubbing");
  paintPressScrub();
}

function paintPressScrub(p) {
  var scrub = document.getElementById("press-scrub");
  var input = document.getElementById("press-scrub-input");
  if (!scrub) return;
  if (p == null) {
    var section = document.getElementById("prize");
    var passed = section && pressTravel ? Math.min(pressTravel, Math.max(0, 16 - section.getBoundingClientRect().top)) : 0;
    p = pressTravel ? passed / pressTravel : 0;
  }
  p = Math.max(0, Math.min(1, p));
  scrub.style.setProperty("--press-t", (p * 100).toFixed(2) + "%");
  if (input && !pressScrubbing) input.value = String(Math.round(p * 1000));
}

function clearFade(frame) {
  if (!frame) return;
  if (frame.dataset.fade) delete frame.dataset.fade;
  frame.style.removeProperty("--fade");
  if (frame.parentElement) frame.parentElement.style.removeProperty("--fade");
}

function markInstability(current) {
  if (current !== pressCurrent) {
    if (pressCurrent) pressCurrent.classList.remove("is-current");
    if (current) current.classList.add("is-current");
    pressCurrent = current;
  }
  var key = current ? current.dataset.ru : "";
  document.querySelectorAll(".press-rain-line.is-hot").forEach(function (line) {
    line.classList.toggle("is-live", !!key && line.dataset.ru === key);
  });
}
