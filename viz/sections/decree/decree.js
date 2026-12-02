// Yellow-marker guides (page fractions of the full Pravda scan).
var DECREE_1949_ANNOTS = [
  { id: "title", x: 0.036, y: 0.0685, w: 0.300, h: 0.0465, textKey: "decreeAnnotTitle" },
  { id: "anyone", x: 0.0260, y: 0.1337, w: 0.3110, h: 0.0235, textKey: "decreeAnnotAnyone" },
  { id: "gifts", x: 0.0390, y: 0.1799, w: 0.2915, h: 0.0164, textKey: "decreeAnnotGifts" },
  { id: "birthday", x: 0.0309, y: 0.2364, w: 0.3045, h: 0.0148, textKey: "decreeAnnotBirthday" }
];

var DECREE_1956_ANNOTS = [
  { id: "title", x: 0.035, y: 0.484, w: 0.455, h: 0.032, textKey: "renameAnnotTitle" },
  { id: "medal", x: 0.040, y: 0.568, w: 0.228, h: 0.014, textKey: "renameAnnotMedal" },
  { id: "ten", x: 0.268, y: 0.520, w: 0.236, h: 0.023, textKey: "renameAnnotTen" }
];

var DECREE_1989_ANNOTS = [
  // Right-column Pravda paragraph on the International Lenin Peace Prize.
  { id: "title", x: 0.8544, y: 0.1795, w: 0.1144, h: 0.0555, textKey: "rename1989AnnotTitle" }
];

/* Coords are on padded scans matched to the Pravda page aspect (1798/2628). */
var DECREE_1989_UKAZ_ANNOTS = [
  { id: "header", x: 0.08, y: 0.1805, w: 0.84, h: 0.096, textKey: "rename1989AnnotHeader" },
  { id: "thinking", x: 0.05, y: 0.3252, w: 0.90, h: 0.0706, textKey: "rename1989AnnotThinking" },
  { id: "rename", x: 0.05, y: 0.4116, w: 0.90, h: 0.0425, textKey: "rename1989AnnotRename" }
];

var DECREE_1989_STATUTE_ANNOTS = [
  { id: "ideology", x: 0.1317, y: 0.162, w: 0.7367, h: 0.12, textKey: "rename1989AnnotIdeology" },
  { id: "groups", x: 0.1317, y: 0.349, w: 0.7367, h: 0.078, textKey: "rename1989AnnotGroups" },
  { id: "april", x: 0.1317, y: 0.728, w: 0.7367, h: 0.034, textKey: "rename1989AnnotApril" },
  { id: "cash", x: 0.1317, y: 0.798, w: 0.7367, h: 0.046, textKey: "rename1989AnnotCash" }
];

var DECREE_CULT_ANNOTS = [
  { id: "cult", x: 0.07, y: 0.185, w: 0.86, h: 0.065, textKey: "destalinAnnotCult" }
];

var DECREE_DEATH_ANNOTS = [
  { id: "death", x: 0.44, y: 0.065, w: 0.52, h: 0.067, textKey: "destalinAnnotDeath" }
];

var DECREE_BERIA_ANNOTS = [
  { id: "beria", x: 0.035, y: 0.226, w: 0.235, h: 0.032, textKey: "destalinAnnotBeria" }
];

var DECREE_MALENKOV_ANNOTS = [
  { id: "malenkov", x: 0.405, y: 0.054, w: 0.57, h: 0.063, textKey: "destalinAnnotMalenkov" }
];

var UKAZ_ANNOT_SETS = [
  { rootId: "ukaz-annots", loupeId: "ukaz-loupe", items: DECREE_1949_ANNOTS },
  { rootId: "ukaz-annots-death", loupeId: "ukaz-loupe-death", items: DECREE_DEATH_ANNOTS },
  { rootId: "ukaz-annots-beria", loupeId: "ukaz-loupe-beria", items: DECREE_BERIA_ANNOTS },
  { rootId: "ukaz-annots-malenkov", loupeId: "ukaz-loupe-malenkov", items: DECREE_MALENKOV_ANNOTS },
  { rootId: "ukaz-annots-cult", loupeId: "ukaz-loupe-cult", items: DECREE_CULT_ANNOTS },
  { rootId: "ukaz-annots-1956", loupeId: "ukaz-loupe-1956", items: DECREE_1956_ANNOTS },
  { rootId: "ukaz-annots-1989", loupeId: "ukaz-loupe-1989", items: DECREE_1989_ANNOTS },
  { rootId: "ukaz-annots-1989-ukaz", loupeId: "ukaz-loupe-1989-ukaz", items: DECREE_1989_UKAZ_ANNOTS },
  { rootId: "ukaz-annots-1989-statute", loupeId: "ukaz-loupe-1989-statute", items: DECREE_1989_STATUTE_ANNOTS }
];

var ukazAnnotState = Object.create(null);

function ukazAnnotSetByRoot(rootId) {
  for (var i = 0; i < UKAZ_ANNOT_SETS.length; i++) {
    if (UKAZ_ANNOT_SETS[i].rootId === rootId) return UKAZ_ANNOT_SETS[i];
  }
  return null;
}

function ukazAnnotStateFor(rootId) {
  if (!ukazAnnotState[rootId]) {
    ukazAnnotState[rootId] = { active: "", pinned: false, built: false };
  }
  return ukazAnnotState[rootId];
}

function syncPageZoom() {
  document.querySelectorAll(".ukaz-loupe.is-page").forEach(function (loupe) {
    var quote = loupe.closest(".ukaz");
    var column = loupe.classList.contains("is-column");
    if (quote) quote.classList.toggle("is-column", column);
    var side = loupe.querySelector(".ukaz-side");
    if (side) {
      side.setAttribute("aria-pressed", column ? "true" : "false");
      var sideKey = side.getAttribute("data-i18n-aria");
      if (column) {
        side.setAttribute("aria-label", t("decreePage"));
      } else if (sideKey) {
        side.setAttribute("aria-label", t(sideKey));
      } else {
        side.setAttribute("aria-label", t("decreeSide"));
      }
    }
    var zoom = quote && quote.querySelector(".ukaz-zoom-label");
    if (zoom) zoom.textContent = t("decreePage");
    var zoomButton = quote && quote.querySelector(".ukaz-zoom");
    if (zoomButton) zoomButton.setAttribute("aria-label", t("decreePage"));
  });
}

function ukazAnnotById(set, id) {
  for (var i = 0; i < set.items.length; i++) {
    if (set.items[i].id === id) return set.items[i];
  }
  return set.items[0];
}

function annotPlain(key) {
  var value = typeof t === "function" ? t(key) : "";
  if (value.indexOf("<") === -1) return value;
  var holder = document.createElement("span");
  holder.innerHTML = value;
  return holder.textContent || "";
}

function renderUkazAnnots(set) {
  var root = document.getElementById(set.rootId);
  if (!root) return;
  var state = ukazAnnotStateFor(set.rootId);
  root.textContent = "";
  var loupe = document.getElementById(set.loupeId);
  var scan = loupe && loupe.querySelector(".ukaz-scan");
  var scanUrl = scan ? "url(\"" + scan.src + "\")" : "none";
  set.items.forEach(function (item) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ukaz-annot";
    btn.dataset.annot = item.id;
    btn.style.setProperty("--x", item.x);
    btn.style.setProperty("--y", item.y);
    btn.style.setProperty("--w", item.w);
    btn.style.setProperty("--h", item.h);
    btn.style.setProperty("--scan", scanUrl);
    var text = document.createElement("span");
    text.className = "ukaz-annot-text";
    text.textContent = annotPlain(item.textKey);
    btn.appendChild(text);
    btn.setAttribute("aria-label", annotPlain(item.textKey));
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      setUkazAnnot(set.rootId, item.id, true);
    });
    root.appendChild(btn);
  });
  state.built = true;
  syncUkazAnnotChrome(set.rootId);
}

function renderDecreeAnnots() {
  UKAZ_ANNOT_SETS.forEach(renderUkazAnnots);
}

function setUkazAnnot(rootId, id, force) {
  var state = ukazAnnotStateFor(rootId);
  var next = id || "";
  if (force && state.active === next) next = "";
  state.active = next;
  state.pinned = !!next;
  syncUkazAnnotChrome(rootId);
}

function setDecreeAnnot(id, force) {
  setUkazAnnot("ukaz-annots", id, force);
}

function syncUkazAnnotChrome(rootId) {
  var set = ukazAnnotSetByRoot(rootId);
  var root = document.getElementById(rootId);
  if (!set || !root) return;
  var state = ukazAnnotStateFor(rootId);
  if (!state.built) renderUkazAnnots(set);
  root.querySelectorAll(".ukaz-annot").forEach(function (btn) {
    var row = ukazAnnotById(set, btn.dataset.annot);
    var on = !!state.active && btn.dataset.annot === state.active;
    var label = annotPlain(row.textKey);
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", label);
    var text = btn.querySelector(".ukaz-annot-text");
    if (text) text.textContent = label;
  });
}

function syncDecreeAnnotChrome() {
  UKAZ_ANNOT_SETS.forEach(function (set) {
    syncUkazAnnotChrome(set.rootId);
  });
}

function clearUkazAnnot(rootId) {
  var state = ukazAnnotStateFor(rootId);
  state.active = "";
  state.pinned = false;
  syncUkazAnnotChrome(rootId);
}

function loupeZoomProgress(loupe) {
  if (!loupe) return 0;
  if (loupe.classList.contains("is-column")) return 1;
  return parseFloat(getComputedStyle(loupe).getPropertyValue("--zoom")) || 0;
}

function syncUkazAnnotVisibility() {
  UKAZ_ANNOT_SETS.forEach(function (set) {
    var root = document.getElementById(set.rootId);
    var loupe = document.getElementById(set.loupeId);
    if (!root || !loupe) return;
    if (!ukazAnnotStateFor(set.rootId).built) renderUkazAnnots(set);
    var show = loupeZoomProgress(loupe) >= 0.9;
    if (set.rootId === "ukaz-annots" && foundingUseSticky()) {
      var step = foundingStepName(foundingProgress());
      show = step !== "page";
      root.hidden = !show;
      if (!show) {
        clearUkazAnnot(set.rootId);
        return;
      }
      var state = ukazAnnotStateFor(set.rootId);
      if (state.active !== step) setUkazAnnot(set.rootId, step, false);
      else syncUkazAnnotChrome(set.rootId);
      return;
    }
    root.hidden = !show;
    if (!show) clearUkazAnnot(set.rootId);
    else syncUkazAnnotChrome(set.rootId);
  });
}

function syncDecreeAnnotProgress(zoom, front) {
  var root = document.getElementById("ukaz-annots");
  if (!root) return;
  var state = ukazAnnotStateFor("ukaz-annots");
  if (!state.built) renderUkazAnnots(ukazAnnotSetByRoot("ukaz-annots"));
  // Markers only after the zoom settles - not while the crop is still moving in.
  var show = !!front && zoom >= 0.9;
  root.hidden = !show;
  if (!show) {
    clearUkazAnnot("ukaz-annots");
    return;
  }
  syncUkazAnnotChrome("ukaz-annots");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderDecreeAnnots);
} else {
  renderDecreeAnnots();
}

function relayoutDecree(quote, target) {
  if (!quote.closest("#decree-1949") || typeof layoutPress !== "function") return;
  var decree = document.getElementById("decree-1949");
  // Inside the press stage the decree is sticky/absolute, so window scroll
  // does not move it - chasing its top would jump the page (esp. on phone).
  if (decree && decree.closest(".press-stage")) {
    if (typeof syncPress === "function") syncPress();
    return;
  }
  layoutPress();
  syncPress();
  if (!decree || target == null) return;
  var root = document.documentElement;
  var prev = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  var y = window.scrollY;
  for (var i = 0; i < 6; i++) {
    var dy = decree.getBoundingClientRect().top - target;
    if (Math.abs(dy) < 2) break;
    y += dy;
    window.scrollTo(0, Math.max(0, y));
    syncPress();
  }
  root.style.scrollBehavior = prev;
}

function setPageColumn(quote, column) {
  var loupe = quote.querySelector(".ukaz-loupe");
  if (!loupe) return;
  var decree = document.getElementById("decree-1949");
  var target = decree ? decree.getBoundingClientRect().top : null;
  loupe.classList.toggle("is-column", column);
  quote.classList.toggle("is-column", column);
  var lens = loupe.querySelector(".ukaz-lens");
  var mark = loupe.querySelector(".ukaz-mark");
  if (lens) lens.classList.remove("is-on");
  if (mark) mark.classList.remove("is-on");
  syncPageZoom();
  syncUkazAnnotVisibility();
  relayoutDecree(quote, target);
}

document.body.addEventListener("click", function (event) {
  var zoom = event.target.closest(".ukaz-zoom, .ukaz-side");
  if (zoom) {
    var quote = zoom.closest(".ukaz");
    var loupe = quote && quote.querySelector(".ukaz-loupe");
    if (!quote || !loupe || loupe.classList.contains("is-scrub")) return;
    setPageColumn(quote, !loupe.classList.contains("is-column"));
    return;
  }
  var button = event.target.closest(".ukaz-original");
  if (!button) return;
  var quote = button.closest(".ukaz");
  if (!quote) return;
  var decree = document.getElementById("decree-1949");
  var target = decree && quote.closest("#decree-1949") ? decree.getBoundingClientRect().top : null;
  quote.classList.toggle("is-open");
  syncOriginalButton();
  var lens = quote.querySelector(".ukaz-lens");
  var mark = quote.querySelector(".ukaz-mark");
  if (lens) lens.classList.remove("is-on");
  if (mark) mark.classList.remove("is-on");
  relayoutDecree(quote, target);
});

document.querySelectorAll(".ukaz-loupe").forEach(function (loupe) {
  var img = loupe.querySelector(".ukaz-scan");
  var lens = loupe.querySelector(".ukaz-lens");
  var mark = loupe.querySelector(".ukaz-mark");
  var text = loupe.closest(".ukaz-text");
  if (!img || !lens || !mark || !text) return;
  // Fig. 5 / 7 story stacks: side crop + markers are enough; the floating
  // magnifier fights the stack and is hard to use on a phone.
  if (loupe.closest(".destalin")) return;

  function hideLens() {
    lens.classList.remove("is-on");
    mark.classList.remove("is-on");
  }

  function placeLens(clientX, clientY) {
    // Inside the press sticky stage the floating loupe spills the zoom box;
    // scroll zoom + the side crop already carry the reading.
    if (loupe.closest(".press-stage")) {
      hideLens();
      return;
    }
    var rect = img.getBoundingClientRect();
    var viewEl = loupe.querySelector(".ukaz-view");
    var limit = viewEl ? viewEl.getBoundingClientRect() : rect;
    if (clientX < limit.left || clientY < limit.top || clientX > limit.right || clientY > limit.bottom) {
      hideLens();
      return;
    }
    // Page overview is too small to loupe; allow it once the decree is enlarged
    // by click (is-column) or by the press scroll zoom (is-zoomed / --zoom).
    var quote = loupe.closest(".ukaz");
    var zoom = parseFloat(getComputedStyle(loupe).getPropertyValue("--zoom")) || 0;
    var decreeClose =
      loupe.classList.contains("is-column") ||
      (quote && quote.classList.contains("is-zoomed")) ||
      zoom >= 0.84;
    if (loupe.classList.contains("is-page") && !decreeClose) {
      hideLens();
      return;
    }
    var x = clientX - rect.left;
    var y = clientY - rect.top;
    var visX = limit.left - rect.left;
    var visY = limit.top - rect.top;
    var visW = limit.width;
    var visH = limit.height;
    // Prefer the full figure/destalin width (as in 1949/1989), not the narrow page card.
    var frameEl = loupe.closest(".doc") || loupe.closest(".destalin") || text;
    var frame = frameEl.getBoundingClientRect();
    var loupeRect = loupe.getBoundingClientRect();
    var zoom = Math.min(2.15, Math.max(1.65, frame.width / visW));
    var band = Math.max(72, Math.min(visH * 0.2, 128));
    band = Math.min(band, visH * 0.45);
    var paneCap = Math.min(frame.width * 0.62, 440);
    if (band * zoom > paneCap) band = paneCap / zoom;
    var paneW = Math.min(frame.width, visW * zoom);
    var viewW = paneW / zoom;
    if (viewW > visW) {
      viewW = visW;
      paneW = viewW * zoom;
    }
    var srcX = x - viewW / 2;
    srcX = Math.max(visX, Math.min(srcX, visX + visW - viewW));
    var srcY = y - band / 2;
    srcY = Math.max(visY, Math.min(srcY, visY + visH - band));
    var paneH = band * zoom;
    var left = (frame.left + (frame.width - paneW) / 2) - loupeRect.left;
    var top = (rect.top - loupeRect.top) + srcY + band + 10;
    mark.style.left = (rect.left - loupeRect.left + srcX) + "px";
    mark.style.top = (rect.top - loupeRect.top + srcY) + "px";
    mark.style.width = viewW + "px";
    mark.style.height = band + "px";
    lens.style.left = left + "px";
    lens.style.top = top + "px";
    lens.style.width = paneW + "px";
    lens.style.height = paneH + "px";
    lens.style.backgroundImage = "url(\"" + img.src + "\")";
    lens.style.backgroundSize = (rect.width * zoom) + "px " + (rect.height * zoom) + "px";
    lens.style.backgroundPosition = (-srcX * zoom) + "px " + (-srcY * zoom) + "px";
    mark.classList.add("is-on");
    lens.classList.add("is-on");
  }

  loupe.addEventListener("pointermove", function (event) {
    if (event.pointerType === "touch" && event.buttons === 0) return;
    placeLens(event.clientX, event.clientY);
  });
  loupe.addEventListener("pointerdown", function (event) {
    if (event.pointerType !== "touch") return;
    if (event.target.closest(".ukaz-side, .ukaz-zoom")) return;
    loupe.setPointerCapture(event.pointerId);
    placeLens(event.clientX, event.clientY);
  });
  loupe.addEventListener("pointerup", hideLens);
  loupe.addEventListener("pointercancel", hideLens);
  loupe.addEventListener("pointerleave", function (event) {
    if (event.pointerType !== "touch") hideLens();
  });
});

var destalinPrevStop = -1;
var destalinAnimating = false;

// Start on the renaming decree; › then walks the earlier destalinization stops.
var DESTALIN_STOP_COUNT = 5;
var destalinStop = DESTALIN_STOP_COUNT - 1;
var destalinReady = false;
var destalinCropRaf = 0;

function destalinReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function destalinStops() {
  return Array.prototype.slice.call(document.querySelectorAll("#destalin-carousel .destalin-panel.is-stop"));
}

function applyDestalin(stopIndex, opts) {
  opts = opts || {};
  var enterCrop = !!opts.enterCrop;
  var animateCrop = !!opts.animateCrop;
  var stops = destalinStops();
  if (!stops.length) return;
  var index = Math.max(0, Math.min(stops.length - 1, stopIndex));
  if (destalinCropRaf) {
    cancelAnimationFrame(destalinCropRaf);
    destalinCropRaf = 0;
  }
  stops.forEach(function (panel, i) {
    var current = i === index;
    panel.classList.toggle("is-current", current);
    panel.classList.toggle(
      "is-prev",
      destalinPrevStop >= 0 && i === destalinPrevStop && i !== index
    );
    var quote = panel.querySelector(".ukaz");
    if (!quote) return;
    if (!current) {
      setPageColumn(quote, false);
      return;
    }
    if (!enterCrop) return;
    if (animateCrop) {
      setPageColumn(quote, false);
      destalinCropRaf = requestAnimationFrame(function () {
        destalinCropRaf = requestAnimationFrame(function () {
          destalinCropRaf = 0;
          if (destalinStop !== index || !panel.classList.contains("is-current")) return;
          setPageColumn(quote, true);
        });
      });
    } else {
      setPageColumn(quote, true);
    }
  });
  syncUkazAnnotVisibility();
}

var DESTALIN_CAPTION_KEYS = [
  "destalinCapDeath",
  "destalinCapBeria",
  "destalinCapMalenkov",
  "destalinCapCult",
  "destalinCapRename"
];

var DESTALIN_ASK_KEYS = [
  "destalinAskDeath",
  "destalinAskBeria",
  "destalinAskMalenkov",
  "destalinAskCult",
  "destalinAskRename"
];

function syncDestalinButton() {
  var next = document.getElementById("destalin-next");
  var label = document.getElementById("destalin-next-label");
  var caption = document.getElementById("destalin-caption");
  var stops = destalinStops();
  if (!next || !stops.length) return;
  var atRename = destalinStop === stops.length - 1;
  var askKey = DESTALIN_ASK_KEYS[destalinStop] || "destalinWhatNext";
  var capKey = DESTALIN_CAPTION_KEYS[destalinStop] || DESTALIN_CAPTION_KEYS[0];
  next.classList.toggle("is-why", atRename);
  next.disabled = destalinAnimating;
  next.setAttribute("data-i18n-aria", askKey);
  if (caption) {
    caption.setAttribute("data-i18n", capKey);
    caption.setAttribute("data-i18n-html", "");
    if (typeof t === "function") caption.innerHTML = t(capKey);
  }
  if (label) {
    label.setAttribute("data-i18n", askKey);
    if (typeof t === "function") label.textContent = t(askKey);
  }
  if (typeof t === "function") {
    next.setAttribute("aria-label", t(askKey));
  }
}

function setDestalinStop(stopIndex, animate) {
  var stops = destalinStops();
  if (!stops.length) return;
  var nextStop = Math.max(0, Math.min(stops.length - 1, stopIndex));
  var from = destalinStop;
  var changed = from !== nextStop;
  destalinStop = nextStop;
  var enterCrop = changed || !destalinReady;
  if (animate && changed) destalinPrevStop = from;
  destalinAnimating = false;
  applyDestalin(destalinStop, {
    enterCrop: enterCrop,
    animateCrop: !!(animate && changed && !destalinReduced())
  });
  destalinReady = true;
  syncDestalinButton();
  if (animate && changed && DESTALIN_ASK_KEYS[from] === "destalinAskDeath" && typeof extraMarkSection === "function") {
    extraMarkSection("decree-1956");
  }
}

function layoutDestalin() {
  var track = document.getElementById("destalin-carousel");
  var next = document.getElementById("destalin-next");
  if (!track) return;
  if (next && !next.dataset.destalinBound) {
    next.dataset.destalinBound = "1";
    function advanceDestalin() {
      if (destalinAnimating) return;
      var stops = destalinStops();
      if (!stops.length) return;
      setDestalinStop((destalinStop + 1) % stops.length, true);
    }
    next.addEventListener("click", advanceDestalin);
  }
  setDestalinStop(destalinStop, false);
}

function syncDestalin() {
  if (docStorySticky("decree-1956")) return;
  if (!destalinAnimating) applyDestalin(destalinStop);
  syncDestalinButton();
}

layoutDestalin();
syncDestalin();

var rename1989Stop = 0;
var rename1989Ready = false;
var rename1989PrevStop = -1;
var rename1989CropRaf = 0;
var rename1989Animating = false;

var RENAME1989_CAPTION_KEYS = ["rename1989CapPravda", "rename1989CapUkaz", "rename1989CapStatute"];
var RENAME1989_ASK_KEYS = ["rename1989AskPravda", "rename1989AskUkaz", "rename1989AskStatute"];

function rename1989Stops() {
  return Array.prototype.slice.call(
    document.querySelectorAll("#rename-1989-carousel .destalin-panel.is-stop")
  );
}

function syncRename1989Button() {
  var next = document.getElementById("rename-1989-next");
  var label = document.getElementById("rename-1989-next-label");
  var caption = document.getElementById("rename-1989-caption");
  var stops = rename1989Stops();
  if (!next || !stops.length) return;
  var askKey = RENAME1989_ASK_KEYS[rename1989Stop] || RENAME1989_ASK_KEYS[0];
  var capKey = RENAME1989_CAPTION_KEYS[rename1989Stop] || RENAME1989_CAPTION_KEYS[0];
  next.disabled = rename1989Animating;
  next.setAttribute("data-i18n-aria", askKey);
  if (caption) {
    caption.setAttribute("data-i18n", capKey);
    caption.setAttribute("data-i18n-html", "");
    if (typeof t === "function") caption.innerHTML = t(capKey);
  }
  if (label) {
    label.setAttribute("data-i18n", askKey);
    if (typeof t === "function") label.textContent = t(askKey);
  }
  if (typeof t === "function") next.setAttribute("aria-label", t(askKey));
}

function applyRename1989(stopIndex, opts) {
  opts = opts || {};
  var enterCrop = !!opts.enterCrop;
  var animateCrop = !!opts.animateCrop;
  var stops = rename1989Stops();
  if (!stops.length) return;
  var index = Math.max(0, Math.min(stops.length - 1, stopIndex));
  if (rename1989CropRaf) {
    cancelAnimationFrame(rename1989CropRaf);
    rename1989CropRaf = 0;
  }
  stops.forEach(function (panel, i) {
    var current = i === index;
    panel.classList.toggle("is-current", current);
    panel.classList.toggle(
      "is-prev",
      rename1989PrevStop >= 0 && i === rename1989PrevStop && i !== index
    );
    var quote = panel.querySelector(".ukaz");
    if (!quote) return;
    if (!current) {
      setPageColumn(quote, false);
      return;
    }
    if (!enterCrop) return;
    if (animateCrop) {
      setPageColumn(quote, false);
      rename1989CropRaf = requestAnimationFrame(function () {
        rename1989CropRaf = requestAnimationFrame(function () {
          rename1989CropRaf = 0;
          if (rename1989Stop !== index || !panel.classList.contains("is-current")) return;
          setPageColumn(quote, true);
        });
      });
    } else {
      setPageColumn(quote, true);
    }
  });
  syncUkazAnnotVisibility();
}

function setRename1989Stop(stopIndex, animate) {
  var stops = rename1989Stops();
  if (!stops.length) return;
  var nextStop = Math.max(0, Math.min(stops.length - 1, stopIndex));
  var from = rename1989Stop;
  var changed = from !== nextStop;
  rename1989Stop = nextStop;
  var enterCrop = changed || !rename1989Ready;
  if (animate && changed) rename1989PrevStop = from;
  rename1989Animating = false;
  applyRename1989(rename1989Stop, {
    enterCrop: enterCrop,
    animateCrop: !!(animate && changed && !destalinReduced())
  });
  rename1989Ready = true;
  syncRename1989Button();
  if (animate && changed && RENAME1989_ASK_KEYS[from] === "rename1989AskUkaz" && typeof extraMarkSection === "function") {
    extraMarkSection("decree-1989");
  }
}

function layoutRename1989() {
  var track = document.getElementById("rename-1989-carousel");
  var next = document.getElementById("rename-1989-next");
  if (!track) return;
  if (next && !next.dataset.rename1989Bound) {
    next.dataset.rename1989Bound = "1";
    function advanceRename1989() {
      if (rename1989Animating) return;
      var stops = rename1989Stops();
      if (!stops.length) return;
      setRename1989Stop((rename1989Stop + 1) % stops.length, true);
    }
    next.addEventListener("click", advanceRename1989);
  }
  setRename1989Stop(rename1989Stop, false);
}

function syncRename1989() {
  if (docStorySticky("decree-1989")) return;
  if (!rename1989Animating) applyRename1989(rename1989Stop);
  syncRename1989Button();
}

layoutRename1989();
syncRename1989();

function layoutFounding() {
  var scrolly = document.getElementById("founding-scrolly");
  var steps = document.getElementById("founding-steps");
  var loupe = document.getElementById("ukaz-loupe");
  var quote = loupe && loupe.closest(".ukaz");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (scrolly) scrolly.classList.toggle("is-sticky", !!(scrolly && !reduced));
  if (steps) steps.hidden = reduced;
  if (!loupe || !quote || loupe.closest(".press-stage")) return;
  if (reduced || !scrolly) {
    loupe.classList.add("is-column");
    quote.classList.add("is-column");
    syncPageZoom();
    syncUkazAnnotVisibility();
    return;
  }
  buildFoundingScrub();
  syncFounding();
}

function foundingUseSticky() {
  var scrolly = document.getElementById("founding-scrolly");
  return !!(scrolly && scrolly.classList.contains("is-sticky"));
}

function foundingStickyTop() {
  return document.documentElement.getAttribute("data-display") === "phone" ? 8 : 16;
}

function foundingProgress() {
  var scrolly = document.getElementById("founding-scrolly");
  var pin = document.getElementById("founding-pin");
  if (!scrolly || !pin || !foundingUseSticky()) return 0;
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var passed = Math.min(travel, Math.max(0, foundingStickyTop() - scrolly.getBoundingClientRect().top));
  return travel > 0 ? passed / travel : 0;
}

function foundingAnnotSteps() {
  return ["page", "title", "anyone", "gifts", "birthday"];
}

function foundingStepName(progress) {
  var steps = foundingAnnotSteps();
  var t = Math.max(0, Math.min(0.9999, progress));
  return steps[Math.min(steps.length - 1, Math.floor(t * steps.length))];
}

var foundingScrubbing = false;

function buildFoundingScrub() {
  var host = document.getElementById("founding-scrub-marks");
  if (!host || host.childElementCount) return;
  var steps = foundingAnnotSteps();
  for (var i = 0; i <= steps.length; i++) {
    var mark = document.createElement("span");
    mark.className = "chronicle-scrub-mark";
    mark.style.left = ((i / steps.length) * 100).toFixed(2) + "%";
    host.appendChild(mark);
  }
  var input = document.getElementById("founding-scrub-input");
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("pointerdown", function () { foundingScrubbing = true; });
    input.addEventListener("input", onFoundingScrubInput);
    input.addEventListener("change", onFoundingScrubEnd);
    input.addEventListener("pointerup", onFoundingScrubEnd);
    input.addEventListener("keyup", onFoundingScrubEnd);
  }
}

function foundingScrollToProgress(p) {
  var scrolly = document.getElementById("founding-scrolly");
  var pin = document.getElementById("founding-pin");
  if (!scrolly || !pin) return;
  p = Math.max(0, Math.min(1, p));
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var wantTop = foundingStickyTop() - p * travel;
  var dy = scrolly.getBoundingClientRect().top - wantTop;
  if (Math.abs(dy) > 0.5) window.scrollBy(0, dy);
  if (typeof syncSectionFade === "function") syncSectionFade();
  syncFounding();
}

function onFoundingScrubInput() {
  var input = document.getElementById("founding-scrub-input");
  var scrub = document.getElementById("founding-scrub");
  if (!input) return;
  foundingScrubbing = true;
  if (scrub) scrub.classList.add("is-scrubbing");
  var p = Number(input.value) / 1000;
  if (scrub) scrub.style.setProperty("--chronicle-t", (Math.max(0, Math.min(1, p)) * 100).toFixed(2) + "%");
  foundingScrollToProgress(p);
}

function onFoundingScrubEnd() {
  var scrub = document.getElementById("founding-scrub");
  foundingScrubbing = false;
  if (scrub) scrub.classList.remove("is-scrubbing");
  paintFoundingScrub();
}

function paintFoundingScrub() {
  var scrub = document.getElementById("founding-scrub");
  var input = document.getElementById("founding-scrub-input");
  if (!scrub) return;
  var p = foundingProgress();
  scrub.style.setProperty("--chronicle-t", (p * 100).toFixed(2) + "%");
  if (input && !foundingScrubbing) input.value = String(Math.round(p * 1000));
}

function syncLoupeFocus(loupe, row) {
  if (!loupe) return;
  if (row) {
    loupe.style.setProperty("--focus-y", row.y);
    loupe.style.setProperty("--focus-h", row.h);
  } else {
    loupe.style.removeProperty("--focus-y");
    loupe.style.removeProperty("--focus-h");
  }
}

function foundingApplyStep(step) {
  var loupe = document.getElementById("ukaz-loupe");
  var quote = loupe && loupe.closest(".ukaz");
  if (!loupe || !quote) return;
  var column = step !== "page";
  if (loupe.classList.contains("is-column") !== column) loupe.classList.toggle("is-column", column);
  if (quote.classList.contains("is-column") !== column) quote.classList.toggle("is-column", column);
  var row = column && ukazAnnotById({ items: DECREE_1949_ANNOTS }, step);
  syncLoupeFocus(loupe, row || null);
  syncPageZoom();
  syncUkazAnnotVisibility();
}

function paintFoundingSlips() {
  var host = document.getElementById("founding-slips");
  if (!host) return;
  var p = foundingProgress() * foundingAnnotSteps().length;
  var travel = Math.max(160, host.clientHeight || 0);
  Array.prototype.forEach.call(host.querySelectorAll(".chronicle-slip"), function (slip) {
    var n = Number(slip.getAttribute("data-step")) || 1;
    var local = ageSlipLocal(p, n);
    var shift;
    var opacity;
    if (local < 0) {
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
    var live = opacity > 0.15 && local >= 0 && local <= 1;
    slip.classList.toggle("is-live", live);
    if (live) slip.removeAttribute("aria-hidden");
    else slip.setAttribute("aria-hidden", "true");
  });
}

function syncFounding() {
  if (!foundingUseSticky()) return;
  var steps = foundingAnnotSteps();
  var step = foundingStepName(foundingProgress());
  foundingApplyStep(step);
  paintFoundingSlips();
  paintFoundingScrub();
  // page -> title is the first change. The second change opens the hymn.
  if (steps.indexOf(step) >= 2 && typeof extraMarkSection === "function") {
    extraMarkSection("decree-1949");
  }
}

layoutFounding();

var DOC_STORY_PAGES = {
  "decree-1956": [
    { panel: "destalin-rename", loupeId: "ukaz-loupe-1956", annotRoot: "ukaz-annots-1956", pageKey: "destalinCapRename", annots: [], afterKeys: [{ slipKey: "destalinRenameSum", column: true, showAnnots: true }, { slipKey: "destalinAskRename", column: true, showAnnots: true, choice: true }] },
    { panel: "destalin-death", loupeId: "ukaz-loupe-death", annotRoot: "ukaz-annots-death", pageKey: "destalinCapDeath", annots: ["death"] },
    { panel: "destalin-1953-191", loupeId: "ukaz-loupe-beria", annotRoot: "ukaz-annots-beria", pageKey: "destalinCapBeria", annots: ["beria"] },
    { panel: "destalin-1955-040", loupeId: "ukaz-loupe-malenkov", annotRoot: "ukaz-annots-malenkov", pageKey: "destalinCapMalenkov", annots: ["malenkov"] },
    { panel: "destalin-cult", loupeId: "ukaz-loupe-cult", annotRoot: "ukaz-annots-cult", pageKey: "destalinCapCult", annots: ["cult"] }
  ],
  "decree-1989": [
    { panel: "rename-1989-pravda", loupeId: "ukaz-loupe-1989", annotRoot: "ukaz-annots-1989", pageKey: "rename1989CapPravdaLead", annots: [], afterKeys: [{ slipKey: "rename1989CapPravdaZoom", column: true, showAnnots: true }] },
    { panel: "rename-1989-ukaz", loupeId: "ukaz-loupe-1989-ukaz", annotRoot: "ukaz-annots-1989-ukaz", pageKey: "rename1989CapUkaz", annots: [], column: true, showAnnots: true },
    { panel: "rename-1989-statute", loupeId: "ukaz-loupe-1989-statute", annotRoot: "ukaz-annots-1989-statute", pageKey: "rename1989CapStatute", annots: ["ideology", "groups", "april"] }
  ]
};

function docStorySticky(sectionId) {
  var id = sectionId === "decree-1956" ? "destalin-scrolly" : sectionId === "decree-1989" ? "rename-scrolly" : "";
  var el = id && document.getElementById(id);
  return !!(el && el.classList.contains("is-sticky"));
}

function docStorySteps(sectionId) {
  var steps = [];
  (DOC_STORY_PAGES[sectionId] || []).forEach(function (page) {
    steps.push({
      panel: page.panel,
      loupeId: page.loupeId,
      annotRoot: page.annotRoot,
      annotId: "",
      slipKey: page.pageKey,
      column: !!page.column,
      showAnnots: !!page.showAnnots
    });
    page.annots.forEach(function (annotId) {
      var set = ukazAnnotSetByRoot(page.annotRoot);
      var row = set && ukazAnnotById(set, annotId);
      steps.push({
        panel: page.panel,
        loupeId: page.loupeId,
        annotRoot: page.annotRoot,
        annotId: annotId,
        slipKey: row ? row.textKey : page.pageKey,
        column: true
      });
    });
    var after = page.afterKeys || (page.afterKey ? [page.afterKey] : []);
    after.forEach(function (item) {
      var slipKey = item && item.slipKey ? item.slipKey : item;
      steps.push({
        panel: page.panel,
        loupeId: page.loupeId,
        annotRoot: page.annotRoot,
        annotId: "",
        slipKey: slipKey,
        column: !!(item && item.column),
        showAnnots: !!(item && item.showAnnots),
        choice: !!(item && item.choice)
      });
    });
  });
  return steps;
}

function createDocStorySlip(step, index) {
  var slip = document.createElement("p");
  slip.className = "chronicle-slip";
  slip.setAttribute("data-step", String(index + 1));
  if (step.choice) {
    slip.classList.add("chronicle-slip-choice");
    var text = document.createElement("span");
    text.className = "chronicle-slip-text";
    text.setAttribute("data-i18n", step.slipKey);
    text.innerHTML = typeof t === "function" ? t(step.slipKey) : "";
    var ask = document.createElement("span");
    ask.className = "chronicle-choice-ask";
    ask.setAttribute("data-i18n", "destalinWantKnow");
    ask.textContent = typeof t === "function" ? t("destalinWantKnow") : "";
    var actions = document.createElement("span");
    actions.className = "chronicle-choice-actions";
    [["yes", "destalinYes"], ["no", "destalinNo"]].forEach(function (pair) {
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("data-choice", pair[0]);
      button.setAttribute("data-i18n", pair[1]);
      button.textContent = typeof t === "function" ? t(pair[1]) : "";
      actions.appendChild(button);
    });
    slip.appendChild(text);
    slip.appendChild(ask);
    slip.appendChild(actions);
  } else {
    slip.setAttribute("data-i18n", step.slipKey);
    slip.setAttribute("data-i18n-html", "");
    slip.innerHTML = typeof t === "function" ? t(step.slipKey) : "";
  }
  return slip;
}

function paintDocStoryMarks(state) {
  var marks = document.getElementById(state.cfg.marksId);
  if (!marks) return;
  var n = state.steps.length || 1;
  marks.textContent = "";
  for (var i = 0; i <= n; i++) {
    var mark = document.createElement("span");
    mark.className = "chronicle-scrub-mark";
    mark.style.left = ((i / n) * 100).toFixed(2) + "%";
    marks.appendChild(mark);
  }
}

function revealDocStory(state) {
  if (!state.pending || !state.pending.length) return;
  var stepsHost = document.getElementById(state.cfg.stepsId);
  var slipsHost = document.getElementById(state.cfg.slipsId);
  var extra = state.pending;
  state.pending = [];
  extra.forEach(function (step) {
    var index = state.steps.length;
    state.steps.push(step);
    if (slipsHost) slipsHost.appendChild(createDocStorySlip(step, index));
    if (stepsHost) {
      var runway = document.createElement("div");
      runway.className = "chronicle-step";
      stepsHost.appendChild(runway);
    }
  });
  paintDocStoryMarks(state);
}

function mountDocStory(cfg) {
  var scrolly = document.getElementById(cfg.scrollyId);
  var pin = document.getElementById(cfg.pinId);
  var stepsHost = document.getElementById(cfg.stepsId);
  var slipsHost = document.getElementById(cfg.slipsId);
  if (!scrolly || !pin || !stepsHost || !slipsHost) return null;
  var allSteps = docStorySteps(cfg.sectionId);
  var choiceAt = -1;
  allSteps.forEach(function (step, index) {
    if (step.choice) choiceAt = index;
  });
  var steps = choiceAt >= 0 ? allSteps.slice(0, choiceAt + 1) : allSteps.slice();
  var state = {
    cfg: cfg,
    steps: steps,
    pending: choiceAt >= 0 ? allSteps.slice(choiceAt + 1) : [],
    scrubbing: false,
    prevIndex: -1
  };
  if (!slipsHost.childElementCount) {
    steps.forEach(function (step, index) {
      slipsHost.appendChild(createDocStorySlip(step, index));
      var runway = document.createElement("div");
      runway.className = "chronicle-step";
      stepsHost.appendChild(runway);
    });
  }
  var marks = document.getElementById(cfg.marksId);
  if (marks && !marks.childElementCount) paintDocStoryMarks(state);
  var input = document.getElementById(cfg.inputId);
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("pointerdown", function () { state.scrubbing = true; });
    input.addEventListener("input", function () {
      state.scrubbing = true;
      var scrub = document.getElementById(cfg.scrubId);
      if (scrub) scrub.classList.add("is-scrubbing");
      var p = Number(input.value) / 1000;
      if (scrub) scrub.style.setProperty("--chronicle-t", (Math.max(0, Math.min(1, p)) * 100).toFixed(2) + "%");
      docStoryScrollTo(state, p);
    });
    function endScrub() {
      state.scrubbing = false;
      var scrub = document.getElementById(cfg.scrubId);
      if (scrub) scrub.classList.remove("is-scrubbing");
      paintDocStoryScrub(state);
    }
    input.addEventListener("change", endScrub);
    input.addEventListener("pointerup", endScrub);
    input.addEventListener("keyup", endScrub);
  }
  if (!slipsHost.dataset.choiceBound) {
    slipsHost.dataset.choiceBound = "1";
    slipsHost.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-choice]");
      if (!button || !slipsHost.contains(button)) return;
      var choice = button.getAttribute("data-choice");
      if (choice === "yes") {
        revealDocStory(state);
        var index = docStoryIndex(state, docStoryProgress(state));
        var next = Math.min(state.steps.length - 1, index + 1);
        docStoryScrollTo(state, (next + 0.42) / state.steps.length, true);
      } else if (choice === "no") {
        var section = document.getElementById(state.cfg.sectionId);
        var following = section && section.nextElementSibling;
        if (!following) return;
        window.scrollTo({ top: following.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
      }
    });
  }
  state.sync = function () { syncDocStory(state); };
  state.layout = function () { layoutDocStory(state); };
  return state;
}

var docStories = [];

function docStoryProgress(state) {
  var scrolly = document.getElementById(state.cfg.scrollyId);
  var pin = document.getElementById(state.cfg.pinId);
  if (!scrolly || !pin || !scrolly.classList.contains("is-sticky")) return 0;
  var top = document.documentElement.getAttribute("data-display") === "phone" ? 8 : 16;
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var passed = Math.min(travel, Math.max(0, top - scrolly.getBoundingClientRect().top));
  return travel > 0 ? passed / travel : 0;
}

function docStoryIndex(state, progress) {
  var n = state.steps.length;
  var t = Math.max(0, Math.min(0.9999, progress));
  return Math.min(n - 1, Math.floor(t * n));
}

function docStoryScrollTo(state, p, smooth) {
  var scrolly = document.getElementById(state.cfg.scrollyId);
  var pin = document.getElementById(state.cfg.pinId);
  if (!scrolly || !pin) return;
  p = Math.max(0, Math.min(1, p));
  var top = document.documentElement.getAttribute("data-display") === "phone" ? 8 : 16;
  var travel = Math.max(0, scrolly.offsetHeight - pin.offsetHeight);
  var dy = scrolly.getBoundingClientRect().top - (top - p * travel);
  if (Math.abs(dy) > 0.5) {
    if (smooth) window.scrollTo({ top: window.scrollY + dy, behavior: "smooth" });
    else window.scrollBy(0, dy);
  }
  if (smooth) return;
  if (typeof syncSectionFade === "function") syncSectionFade();
  syncDocStory(state);
}

function paintDocStoryScrub(state) {
  var scrub = document.getElementById(state.cfg.scrubId);
  var input = document.getElementById(state.cfg.inputId);
  if (!scrub) return;
  var p = docStoryProgress(state);
  scrub.style.setProperty("--chronicle-t", (p * 100).toFixed(2) + "%");
  if (input && !state.scrubbing) input.value = String(Math.round(p * 1000));
}

function paintDocStorySlips(state) {
  var host = document.getElementById(state.cfg.slipsId);
  if (!host) return;
  var p = docStoryProgress(state) * state.steps.length;
  var travel = Math.max(160, host.clientHeight || 0);
  Array.prototype.forEach.call(host.querySelectorAll(".chronicle-slip"), function (slip) {
    var n = Number(slip.getAttribute("data-step")) || 1;
    var local = ageSlipLocal(p, n);
    var shift;
    var opacity;
    if (local < 0) {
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
    var live = opacity > 0.15 && local >= 0 && local <= 1;
    slip.classList.toggle("is-live", live);
    if (live) slip.removeAttribute("aria-hidden");
    else slip.setAttribute("aria-hidden", "true");
    if (typeof t === "function") {
      var text = slip.querySelector(".chronicle-slip-text");
      var key = text ? text.getAttribute("data-i18n") : slip.getAttribute("data-i18n");
      if (key) {
        var next = t(key);
        var node = text || slip;
        if (node._slipHtml !== next) {
          node._slipHtml = next;
          node.innerHTML = next;
        }
      }
    }
  });
}

function applyDocStory(state, index) {
  var step = state.steps[index];
  if (!step) return;
  var root = document.getElementById(state.cfg.rootId);
  if (!root) return;
  var prevPanelId = state.panelId || "";
  var changed = !!(prevPanelId && prevPanelId !== step.panel);
  state.panelId = step.panel;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (changed && !reduced) {
    state.fadingId = prevPanelId;
    if (state.fadeTimer) clearTimeout(state.fadeTimer);
    var leaveId = prevPanelId;
    state.fadeTimer = setTimeout(function () {
      if (state.fadingId !== leaveId) return;
      state.fadingId = "";
      var gone = document.getElementById(leaveId);
      if (gone) gone.classList.remove("is-prev");
    }, 750);
  } else if (changed) {
    state.fadingId = "";
  }
  var fadingId = state.fadingId || "";
  Array.prototype.forEach.call(root.querySelectorAll(".destalin-panel"), function (panel) {
    var on = panel.id === step.panel;
    panel.classList.toggle("is-current", on);
    panel.classList.toggle("is-prev", !on && panel.id === fadingId);
    var loupe = panel.querySelector(".ukaz-loupe");
    var quote = panel.querySelector(".ukaz");
    if (!loupe || !quote) return;
    var column = on && step.column;
    loupe.classList.toggle("is-column", column);
    quote.classList.toggle("is-column", column);
    var focus = null;
    if (column && step.annotId) {
      var set = ukazAnnotSetByRoot(step.annotRoot);
      focus = set && ukazAnnotById(set, step.annotId);
    }
    syncLoupeFocus(loupe, focus);
  });
  syncPageZoom();
  (DOC_STORY_PAGES[state.cfg.sectionId] || []).forEach(function (page) {
    var annots = document.getElementById(page.annotRoot);
    if (!annots) return;
    var show = step.annotRoot === page.annotRoot && (!!step.annotId || step.showAnnots);
    annots.hidden = !show;
    if (!show) {
      clearUkazAnnot(page.annotRoot);
      return;
    }
    if (step.showAnnots && !step.annotId) {
      Array.prototype.forEach.call(annots.querySelectorAll(".ukaz-annot"), function (btn) {
        btn.hidden = false;
      });
      clearUkazAnnot(page.annotRoot);
      return;
    }
    Array.prototype.forEach.call(annots.querySelectorAll(".ukaz-annot"), function (btn) {
      btn.hidden = btn.dataset.annot !== step.annotId;
    });
    var annotState = ukazAnnotStateFor(page.annotRoot);
    if (annotState.active !== step.annotId) setUkazAnnot(page.annotRoot, step.annotId, false);
    else syncUkazAnnotChrome(page.annotRoot);
  });
  if (state.prevIndex < state.cfg.unlockAt && index >= state.cfg.unlockAt && typeof extraMarkSection === "function") {
    extraMarkSection(state.cfg.unlockSection);
  }
  state.prevIndex = index;
}

function syncDocStory(state) {
  var scrolly = document.getElementById(state.cfg.scrollyId);
  if (!scrolly || !scrolly.classList.contains("is-sticky")) return;
  applyDocStory(state, docStoryIndex(state, docStoryProgress(state)));
  paintDocStorySlips(state);
  paintDocStoryScrub(state);
}

function layoutDocStory(state) {
  var scrolly = document.getElementById(state.cfg.scrollyId);
  var stepsHost = document.getElementById(state.cfg.stepsId);
  if (!scrolly) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrolly.classList.toggle("is-sticky", !reduced);
  if (stepsHost) stepsHost.hidden = reduced;
  if (!reduced) syncDocStory(state);
}

function layoutDocChronicles() {
  docStories.forEach(layoutDocStory);
}

function syncDocChronicles() {
  docStories.forEach(syncDocStory);
}

docStories = [
  mountDocStory({
    sectionId: "decree-1956",
    scrollyId: "destalin-scrolly",
    pinId: "destalin-pin",
    stepsId: "destalin-steps",
    slipsId: "destalin-slips",
    scrubId: "destalin-scrub",
    marksId: "destalin-scrub-marks",
    inputId: "destalin-scrub-input",
    rootId: "destalin",
    unlockAt: 5,
    unlockSection: "decree-1956"
  }),
  mountDocStory({
    sectionId: "decree-1989",
    scrollyId: "rename-scrolly",
    pinId: "rename-pin",
    stepsId: "rename-steps",
    slipsId: "rename-slips",
    scrubId: "rename-scrub",
    marksId: "rename-scrub-marks",
    inputId: "rename-scrub-input",
    rootId: "rename-1989",
    unlockAt: 3,
    unlockSection: "decree-1989"
  })
].filter(Boolean);
layoutDocChronicles();

