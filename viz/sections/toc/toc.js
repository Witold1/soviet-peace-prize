var TOC_TARGETS = null;
var TOC_CURRENT = null;

function tocLinks() {
  var nav = document.getElementById("toc");
  if (!nav) return [];
  return Array.prototype.filter.call(nav.querySelectorAll("a"), function (link) {
    if (link.closest("[hidden]")) return false;
    var id = (link.getAttribute("href") || "").replace(/^#/, "");
    var target = id && document.getElementById(id);
    return !target || (!target.hidden && !target.closest("[hidden]"));
  });
}

(function bindTocSmoothScroll() {
  var nav = document.getElementById("toc");
  if (!nav || nav.dataset.smoothBound) return;
  nav.dataset.smoothBound = "1";
  nav.addEventListener("click", function (event) {
    var link = event.target.closest("a[href^='#']");
    if (!link) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("toc-smooth-scroll");
    window.setTimeout(function () {
      document.documentElement.classList.remove("toc-smooth-scroll");
    }, 800);
  });
})();

function tocTargets(links) {
  if (TOC_TARGETS && TOC_TARGETS.length === links.length) return TOC_TARGETS;
  TOC_TARGETS = [];
  for (var i = 0; i < links.length; i++) {
    TOC_TARGETS.push(document.getElementById(links[i].getAttribute("href").slice(1)));
  }
  return TOC_TARGETS;
}

function syncToc() {
  var links = tocLinks();
  if (!links.length) return;
  var targets = tocTargets(links);
  var current = links[0];
  var line = Math.min(160, window.innerHeight * 0.28);
  var i;
  for (i = 0; i < links.length; i++) {
    var el = targets[i];
    if (el && el.getBoundingClientRect().top <= line) current = links[i];
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
    current = links[links.length - 1];
  }
  if (current !== TOC_CURRENT) {
    for (i = 0; i < links.length; i++) {
      if (links[i] === current) links[i].setAttribute("aria-current", "true");
      else links[i].removeAttribute("aria-current");
    }
    TOC_CURRENT = current;
    // Keep the address bar on the active section (replaceState - no history spam).
    // Fig. 3 / 3a stay under #occupation; only TOC sections get a hash.
    try {
      var href = current.getAttribute("href") || "";
      if (href.charAt(0) === "#") {
        var nextHash = href;
        if (window.location.hash !== nextHash) {
          var url = new URL(window.location.href);
          url.hash = nextHash;
          history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      }
    } catch (err) {}
  }
}
