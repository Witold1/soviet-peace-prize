document.getElementById("lang").addEventListener("click", function (event) {
  const button = event.target.closest("[data-set-lang]");
  if (!button || button.getAttribute("data-set-lang") === lang) return;
  setLang(button.getAttribute("data-set-lang"));
});

document.getElementById("display").addEventListener("click", function (event) {
  const button = event.target.closest("[data-set-display]");
  if (!button || button.hidden || button.getAttribute("aria-current") === "true") return;
  setDisplay(button.getAttribute("data-set-display"));
});

// Tablet shell width from css/base.css. Narrower windows can't host a
// larger display mode, so phone/tablet/laptop all look the same.
var DISPLAY_MIN_CHOICE = 768;

function syncDisplayControls() {
  var nav = document.getElementById("display");
  if (!nav) return;
  nav.hidden = window.innerWidth < DISPLAY_MIN_CHOICE;
}

function viewNear(el, margin) {
  if (!el) return false;
  var rect = el.getBoundingClientRect();
  var pad = margin == null ? 160 : margin;
  return rect.bottom > -pad && rect.top < window.innerHeight + pad;
}

function sectionEl(id) {
  return document.getElementById(id);
}

function setDisplay(next) {
  const display = next === "phone" || next === "tablet" ? next : "laptop";
  document.documentElement.setAttribute("data-display", display);
  mapNarrowWas = null;
  yearNarrowWas = null;
  occNarrowWas = null;
  try { localStorage.setItem("laureates-display", display); } catch (err) {}
  try {
    const url = new URL(window.location.href);
    if (display === "laptop") url.searchParams.delete("display");
    else url.searchParams.set("display", display);
    history.replaceState(null, "", url);
  } catch (err) {}
  applyChrome();
  syncFn();
  renderYears();
  if (typeof renderAnnounceChart === "function") renderAnnounceChart();
  // Map only when already loaded or the section is near.
  if (typeof renderMapSequence === "function" || viewNear(sectionEl("births"), 640)) {
    renderMap();
  }
  // Wait a frame so the shell width has reflowed before the swarm measures itself.
  if (typeof renderAges === "function") {
    requestAnimationFrame(function () {
      renderAges();
      if (typeof agesLayoutKey === "function") ageLayoutKey = agesLayoutKey();
      if (typeof layoutAgesSticky === "function") layoutAgesSticky();
      if (typeof syncAges === "function") syncAges();
      if (typeof centerAgeChartScroll === "function") centerAgeChartScroll();
    });
  }
  if (typeof centerAnnounceChartScroll === "function") centerAnnounceChartScroll();
  layoutPress();
  syncPress();
  if (typeof layoutYears === "function") layoutYears();
  if (typeof syncYears === "function") syncYears();
  if (typeof layoutFounding === "function") layoutFounding();
  if (typeof syncFounding === "function") syncFounding();
  if (typeof layoutDocChronicles === "function") layoutDocChronicles();
  if (typeof syncDocChronicles === "function") syncDocChronicles();
  if (typeof layoutDestalin === "function") layoutDestalin();
  if (typeof syncDestalin === "function") syncDestalin();
  if (typeof layoutRename1989 === "function") layoutRename1989();
  if (typeof syncRename1989 === "function") syncRename1989();
  layoutHero(true);
  syncHero();
  syncSectionFade();
  syncToc();
  syncDisplayControls();
}

function setLang(next) {
  lang = next === "ru" ? "ru" : "en";
  try { localStorage.setItem("laureates-lang", lang); } catch (err) {}
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  } catch (err) {}
  applyChrome();
  syncFn();
  if (typeof syncMethod === "function") syncMethod();
  renderHero();
  // Press sits above occupations - lock its runway before Fig. 3/3a reads
  // scroll progress, or reload@3a jumps when #prize height lands later.
  renderPress();
  renderOccupations();
  renderYears();
  if (typeof renderAnnounceChart === "function") renderAnnounceChart();
  renderAges();
  if (typeof renderMapSequence === "function" || viewNear(sectionEl("births"), 640)) {
    renderMap();
  }
  if (typeof renderGhosts === "function") renderGhosts();
  if (typeof syncDebugFigNos === "function") syncDebugFigNos();
  syncSectionFade();
  syncToc();
}

var scrollSyncQueued = false;
var scrollHeroEl = null;
var scrollPrizeEl = null;
var scrollYearsEl = null;
var scrollOccEl = null;
var scrollAgesEl = null;
var scrollFadeSkip = 0;
function runScrollSync() {
  scrollSyncQueued = false;
  if (!scrollHeroEl) scrollHeroEl = document.getElementById("all");
  if (!scrollPrizeEl) scrollPrizeEl = document.getElementById("prize");
  if (!scrollYearsEl) scrollYearsEl = document.getElementById("years");
  if (!scrollOccEl) scrollOccEl = document.getElementById("occupation");
  if (!scrollAgesEl) scrollAgesEl = document.getElementById("ages");
  syncToc();
  if (viewNear(scrollPrizeEl, 240)) syncPress();
  if (viewNear(scrollOccEl, 240) && typeof syncOccupations === "function") syncOccupations();
  if (viewNear(scrollYearsEl, 240) && typeof syncYears === "function") syncYears();
  if (viewNear(document.getElementById("decree-1949"), 280) && typeof syncFounding === "function") syncFounding();
  if ((viewNear(document.getElementById("decree-1956"), 280) || viewNear(document.getElementById("decree-1989"), 280)) && typeof syncDocChronicles === "function") syncDocChronicles();
  if (viewNear(scrollAgesEl, 280) && typeof syncAges === "function") syncAges();
  if (
    (typeof heroMorphing !== "undefined" && heroMorphing) ||
    (typeof heroVisualT === "number" && heroVisualT > 0.01) ||
    (typeof heroTargetT === "number" && heroTargetT > 0.01) ||
    viewNear(scrollHeroEl, 320)
  ) {
    syncHero();
  }
  // Fade is cheaper than before but still walks many rects - run every other frame.
  scrollFadeSkip ^= 1;
  if (scrollFadeSkip) syncSectionFade();
}

window.addEventListener("scroll", function () {
  if (scrollSyncQueued) return;
  scrollSyncQueued = true;
  requestAnimationFrame(runScrollSync);
}, { passive: true });

var yearNarrowWas = null;
var mapNarrowWas = null;
var occNarrowWas = null;
var ageLayoutKey = "";
var resizeSyncQueued = false;
var layoutWidthCached = 0;
window.addEventListener("resize", function () {
  if (resizeSyncQueued) return;
  resizeSyncQueued = true;
  requestAnimationFrame(function () {
    resizeSyncQueued = false;
    var width = window.innerWidth;
    // Mobile URL-bar show/hide fires resize with height-only change. Relayout
    // then rewrites sticky section heights and the page jumps a few lines
    // opposite the scroll. Ignore pure height resizes.
    if (width === layoutWidthCached) {
      var ageKeyH = typeof agesLayoutKey === "function" ? agesLayoutKey() : "";
      if (ageKeyH && ageKeyH !== ageLayoutKey) {
        ageLayoutKey = ageKeyH;
        if (typeof renderAges === "function") renderAges();
      }
      syncDisplayControls();
      return;
    }
    layoutWidthCached = width;
    if (typeof refreshSectionFadeHeight === "function") refreshSectionFadeHeight();
    var narrow = typeof yearChartNarrow === "function" && yearChartNarrow();
    if (narrow !== yearNarrowWas || (narrow && typeof yearsVerticalStale === "function" && yearsVerticalStale())) {
      yearNarrowWas = narrow;
      renderYears();
    }
    var mapNarrow = typeof mapChartNarrow === "function" && mapChartNarrow();
    if (mapNarrow !== mapNarrowWas) {
      mapNarrowWas = mapNarrow;
      if (typeof renderMapSequence === "function" || viewNear(sectionEl("births"), 640)) {
        renderMap();
      }
    }
    var occNarrow = typeof occChartNarrow === "function" && occChartNarrow();
    if (occNarrow !== occNarrowWas) {
      occNarrowWas = occNarrow;
      renderOccupations();
    }
    var ageKey = typeof agesLayoutKey === "function" ? agesLayoutKey() : "";
    if (ageKey && ageKey !== ageLayoutKey) {
      ageLayoutKey = ageKey;
      if (typeof renderAges === "function") renderAges();
    }
    if (typeof layoutAgesSticky === "function") layoutAgesSticky();
    if (typeof syncAges === "function") syncAges();
    if (typeof centerAgeChartScroll === "function") centerAgeChartScroll();
    if (typeof centerAnnounceChartScroll === "function") centerAnnounceChartScroll();
    layoutPress();
    syncPress();
    if (typeof layoutOccSticky === "function") layoutOccSticky();
    if (typeof syncOccupations === "function") syncOccupations();
    if (typeof layoutYears === "function") layoutYears();
    if (typeof syncYears === "function") syncYears();
    if (typeof layoutFounding === "function") layoutFounding();
    if (typeof syncFounding === "function") syncFounding();
  if (typeof layoutDocChronicles === "function") layoutDocChronicles();
  if (typeof syncDocChronicles === "function") syncDocChronicles();
    if (typeof layoutDestalin === "function") layoutDestalin();
    if (typeof syncDestalin === "function") syncDestalin();
    if (typeof layoutRename1989 === "function") layoutRename1989();
    if (typeof syncRename1989 === "function") syncRename1989();
    layoutHero();
    syncHero();
    syncSectionFade();
    syncToc();
    syncDisplayControls();
  });
});

(function () {
  if (!document.documentElement.hasAttribute("data-debug")) return;
  var panel = document.getElementById("debug-controls");
  if (panel) panel.hidden = false;

  var nav = document.getElementById("display-font");
  if (nav) {
    var fontKey = "laureates-debug-display-font";
    function currentFont() {
      var font = document.documentElement.getAttribute("data-display-font");
      return font === "belozerov" ? "belozerov" : "pravda";
    }
    function syncDisplayFont() {
      var font = currentFont();
      nav.querySelectorAll("[data-header-font]").forEach(function (button) {
        if (button.getAttribute("data-header-font") === font) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
    }
    function relayoutAfterFont() {
      if (typeof layoutHero === "function") layoutHero(true);
      if (typeof syncHero === "function") syncHero();
      if (typeof layoutPress === "function") layoutPress();
      if (typeof syncPress === "function") syncPress();
      if (typeof layoutOccSticky === "function") layoutOccSticky();
      if (typeof syncOccupations === "function") syncOccupations();
      if (typeof layoutYears === "function") layoutYears();
      if (typeof syncYears === "function") syncYears();
      if (typeof layoutFounding === "function") layoutFounding();
      if (typeof syncFounding === "function") syncFounding();
      if (typeof layoutDocChronicles === "function") layoutDocChronicles();
      if (typeof syncDocChronicles === "function") syncDocChronicles();
      if (typeof layoutAgesSticky === "function") layoutAgesSticky();
      if (typeof syncAges === "function") syncAges();
      if (typeof layoutDestalin === "function") layoutDestalin();
      if (typeof syncDestalin === "function") syncDestalin();
      if (typeof layoutRename1989 === "function") layoutRename1989();
      if (typeof syncRename1989 === "function") syncRename1989();
    }
    nav.addEventListener("click", function (event) {
      var button = event.target.closest("[data-header-font]");
      if (!button || button.getAttribute("aria-current") === "true") return;
      var font = button.getAttribute("data-header-font") === "pravda" ? "pravda" : "belozerov";
      document.documentElement.setAttribute("data-display-font", font);
      try { sessionStorage.setItem(fontKey, font); } catch (err) {}
      try {
        var url = new URL(window.location.href);
        if (font === "pravda") url.searchParams.delete("font");
        else url.searchParams.set("font", font);
        history.replaceState(null, "", url);
      } catch (err) {}
      syncDisplayFont();
      var family = font === "pravda" ? "Pravda Newspaper" : "Belozerov SP";
      if (document.fonts && document.fonts.load) {
        document.fonts.load("44px \"" + family + "\"").then(relayoutAfterFont).catch(relayoutAfterFont);
      } else {
        relayoutAfterFont();
      }
    });
    syncDisplayFont();
  }

  var plainButton = document.getElementById("debug-plain-toggle");
  if (plainButton) {
    var plainKey = "laureates-debug-plain";
    function syncDebugPlain() {
      var plain = document.documentElement.hasAttribute("data-debug-plain");
      plainButton.setAttribute("aria-pressed", plain ? "true" : "false");
      plainButton.textContent = plain ? "debug: show section colors" : "debug: drop section colors";
    }
    plainButton.addEventListener("click", function () {
      document.documentElement.toggleAttribute("data-debug-plain");
      var plain = document.documentElement.hasAttribute("data-debug-plain");
      try {
        if (plain) sessionStorage.removeItem(plainKey);
        else sessionStorage.setItem(plainKey, "0");
      } catch (err) {}
      syncDebugPlain();
    });
    syncDebugPlain();
  }

  var figButton = document.getElementById("debug-fig-no-toggle");
  if (figButton) {
    var figKey = "laureates-debug-fig-no";
    function syncDebugFigNoButton() {
      var on = document.documentElement.hasAttribute("data-debug-fig-no");
      figButton.setAttribute("aria-pressed", on ? "true" : "false");
      figButton.textContent = on ? "debug: hide fig numbers" : "debug: show fig numbers";
    }
    figButton.addEventListener("click", function () {
      document.documentElement.toggleAttribute("data-debug-fig-no");
      var on = document.documentElement.hasAttribute("data-debug-fig-no");
      try {
        if (on) sessionStorage.setItem(figKey, "1");
        else sessionStorage.removeItem(figKey);
      } catch (err) {}
      syncDebugFigNoButton();
      if (typeof syncDebugFigNos === "function") syncDebugFigNos();
    });
    syncDebugFigNoButton();
  }
})();

// Only take over scroll when we have a Fig. 3/3a sticky anchor to revive.
// Otherwise keep the browser's normal restoration - global "manual" was
// leaving scroll at 0, then occScrollToProgress(0) yanked everyone to Fig. 3.
try {
  if ("scrollRestoration" in history) {
    var occAnchor = null;
    try { occAnchor = sessionStorage.getItem("laureates-occ-scroll"); } catch (err2) {}
    history.scrollRestoration = occAnchor ? "manual" : "auto";
  }
} catch (err) {}

window.addEventListener("pagehide", function () {
  if (typeof saveOccScrollAnchor === "function") saveOccScrollAnchor();
});

function bootApp() {
  setLang(initialLang());
  layoutWidthCached = window.innerWidth;
  if (typeof agesLayoutKey === "function") ageLayoutKey = agesLayoutKey();
  if (typeof refreshSectionFadeHeight === "function") refreshSectionFadeHeight();
  yearNarrowWas = typeof yearChartNarrow === "function" && yearChartNarrow();
  mapNarrowWas = typeof mapChartNarrow === "function" && mapChartNarrow();
  occNarrowWas = typeof occChartNarrow === "function" && occChartNarrow();
  if (typeof bootLazySections === "function") bootLazySections();
}

function afterDebugPark(loaded) {
  if (!loaded) return;
  if (typeof applyChrome === "function") applyChrome();
  if (typeof renderGhosts === "function") renderGhosts();
  if (typeof syncDebugFigNos === "function") syncDebugFigNos();
  if (typeof syncToc === "function") syncToc();
  if (typeof syncSectionFade === "function") syncSectionFade();
}

if (typeof loadDebugPark === "function") {
  loadDebugPark().then(function (loaded) {
    bootApp();
    afterDebugPark(loaded);
  }).catch(function () {
    bootApp();
  });
} else {
  bootApp();
}

window.addEventListener("load", function () {
  if (typeof occDisarmFlip === "function") occDisarmFlip(220);
  var progress = null;
  var wantMode = null;
  if (typeof occStickyInView === "function" && occStickyInView() && typeof occScrollProgress === "function") {
    progress = occScrollProgress();
    wantMode = typeof occScrollMode === "function" ? occScrollMode(progress) : null;
  }
  layoutHero(true);
  if (typeof layoutPress === "function") layoutPress();
  syncHero();
  if (typeof syncPress === "function") syncPress();
  if (typeof layoutOccSticky === "function") layoutOccSticky();
  if (progress != null && typeof occScrollToProgress === "function") {
    occScrollToProgress(progress);
    if (typeof occSnapMode === "function" && wantMode) occSnapMode(wantMode);
  } else if (typeof syncOccupations === "function") {
    syncOccupations();
  }
});
