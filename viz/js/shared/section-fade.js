var SECTION_FADE_MQ = window.matchMedia("(prefers-reduced-motion: reduce)");

function sectionFadeReduced() {
  return SECTION_FADE_MQ.matches;
}

var SECTION_FADE_NODES = null;
// Lock fade math to a stable viewport height. Live innerHeight jumps when the
// mobile URL bar hides; that makes opacity thresholds twitch.
var SECTION_FADE_HEIGHT = 0;

function sectionFadeHeight() {
  if (!SECTION_FADE_HEIGHT) SECTION_FADE_HEIGHT = window.innerHeight || 1;
  return SECTION_FADE_HEIGHT;
}

function refreshSectionFadeHeight() {
  SECTION_FADE_HEIGHT = window.innerHeight || 1;
}

function sectionFadeClear(ids) {
  ids.forEach(function (id) {
    var node = document.getElementById(id);
    if (!node) return;
    node.style.opacity = "";
    delete node.dataset.fadeOpacity;
  });
}

function sectionFadeNodes() {
  if (!SECTION_FADE_NODES) {
    // Fig. 8, Keepsakes, and The data stay opaque - they close the story.
    sectionFadeClear(["births", "extra-gamification", "data"]);
    SECTION_FADE_NODES = Array.prototype.slice.call(
      document.querySelectorAll("#decree-1949, #occupation, #decree-1956, #years, #decree-1989, #ages, #footnotes")
    );
  }
  return SECTION_FADE_NODES;
}

function syncSectionFade() {
  var nodes = sectionFadeNodes();
  if (sectionFadeReduced()) {
    nodes.forEach(function (node) {
      if (node.style.opacity) node.style.opacity = "";
    });
    return;
  }
  var height = sectionFadeHeight();
  var enterEnd = height * 0.46;
  var leaveStart = height * 0.72;
  var leaveEnd = height * 0.06;
  var bandTop = -80;
  var bandBottom = height + 80;
  // Short last section can't scroll into the mid-viewport enter band.
  var atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  var last = nodes.length ? nodes[nodes.length - 1] : null;
  nodes.forEach(function (node) {
    // Cheap vertical skip via offsetTop before paying for layout rects.
    var topApprox = node.offsetTop - window.scrollY;
    var bottomApprox = topApprox + node.offsetHeight;
    if (bottomApprox < bandTop || topApprox > bandBottom) {
      if (node.dataset.fadeOpacity !== "0") {
        node.dataset.fadeOpacity = "0";
        node.style.opacity = "0";
      }
      return;
    }
    var rect = node.getBoundingClientRect();
    var opacity;
    if (rect.bottom < -40 || rect.top > height + 40) {
      opacity = 0;
    } else {
      var enter = (height - rect.top) / (height - enterEnd);
      var leave;
      if (node.id === "occupation") {
        // Sticky runway (wide and narrow) fades on the pin, not the long steps.
        leave = (typeof occUseSticky === "function" && occUseSticky())
          ? rect.bottom / (height * 0.22)
          : (rect.bottom - leaveEnd) / (leaveStart - leaveEnd);
      } else if (node.id === "decree-1949" && typeof foundingUseSticky === "function" && foundingUseSticky()) {
        leave = rect.bottom / (height * 0.22);
      } else if ((node.id === "decree-1956" || node.id === "decree-1989") && typeof docStorySticky === "function" && docStorySticky(node.id)) {
        leave = rect.bottom / (height * 0.22);
      } else if (node.id === "ages" && typeof agesUseSticky === "function" && agesUseSticky()) {
        leave = rect.bottom / (height * 0.22);
      } else {
        leave = (rect.bottom - leaveEnd) / (leaveStart - leaveEnd);
      }
      opacity = Math.min(1, Math.max(0, Math.min(enter, leave)));
    }
    if (node === last && atBottom && rect.top < height) opacity = 1;
    var next = opacity.toFixed(3);
    if (node.dataset.fadeOpacity !== next) {
      node.dataset.fadeOpacity = next;
      node.style.opacity = next;
    }
  });
}

window.addEventListener("load", function () {
  refreshSectionFadeHeight();
  syncSectionFade();
});
