// Draft park (ghosts + ideas) loads only with ?debug=true.
function loadDebugPark() {
  var slot = document.getElementById("debug-park-slot");
  if (!document.documentElement.hasAttribute("data-debug")) {
    if (slot) slot.remove();
    return Promise.resolve(false);
  }
  if (!slot) return Promise.resolve(false);

  function addStylesheet(href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }

  function addScript(src) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[src="' + src + '"]')) {
        resolve();
        return;
      }
      var script = document.createElement("script");
      script.src = src;
      script.onload = function () { resolve(); };
      script.onerror = function () { reject(new Error("Failed to load " + src)); };
      document.body.appendChild(script);
    });
  }

  function insertTocGhost() {
    if (document.querySelector('.toc a[href="#ghosts"]')) return;
    var dataLink = document.querySelector('.toc a[href="#data"]');
    if (!dataLink || !dataLink.parentElement) return;
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#ghosts";
    a.setAttribute("data-i18n", "tocGhost");
    a.textContent = typeof t === "function" ? t("tocGhost") : "Ghost winners (draft)";
    li.appendChild(a);
    dataLink.parentElement.parentElement.insertBefore(li, dataLink.parentElement);
  }

  addStylesheet("sections/ghosts/ghosts.css");
  addStylesheet("sections/drafts/drafts.css");

  return fetch("sections/debug/debug-park.html")
    .then(function (res) {
      if (!res.ok) throw new Error("debug-park.html " + res.status);
      return res.text();
    })
    .then(function (html) {
      slot.insertAdjacentHTML("beforebegin", html);
      slot.remove();
      insertTocGhost();
      return addScript("sections/ghosts/ghosts.js");
    })
    .then(function () {
      return addScript("sections/drafts/drafts.js");
    })
    .then(function () {
      return true;
    });
}

function syncDebugFigNos() {
  var on = document.documentElement.hasAttribute("data-debug-fig-no");
  document.querySelectorAll("[data-fig]").forEach(function (host) {
    var key = host.getAttribute("data-fig");
    var span = host.querySelector(":scope > .fig-no");
    if (!on) {
      if (span) span.remove();
      return;
    }
    if (!span) {
      span = document.createElement("span");
      span.className = "fig-no";
      var figId = host.getAttribute("data-fig-id");
      if (figId) span.id = figId;
      span.setAttribute("data-i18n", key);
      span.textContent = typeof t === "function" ? t(key) : key;
      host.insertBefore(document.createTextNode(" "), host.firstChild);
      host.insertBefore(span, host.firstChild);
    } else if (typeof t === "function") {
      var liveKey = span.getAttribute("data-i18n") || key;
      span.textContent = t(liveKey);
    }
  });
  if (on && typeof refreshOccMorphCopy === "function") refreshOccMorphCopy();
}
