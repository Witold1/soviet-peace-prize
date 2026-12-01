// Extra gamification: a case of objects from the chronicles.
// A chronicle leaves its objects once the reader has come to that section.
// An empty place links there. A filled place opens a short explanation.
// Kept in sessionStorage: a reload keeps it, closing the tab clears it.

var EXTRA_STORE = "laureates-extra-gamification";
var EXTRA_FIG = "../figures/gamefication/";

var EXTRA_ITEMS = [
  {
    id: "hymn",
    section: "decree-1949",
    kind: "disc",
    href: "https://www.youtube.com/watch?v=lFuyHyGYFVA",
    nameKey: "extraHymnName",
    aboutKey: "extraHymnAbout",
    whereKey: "extraWhere1949"
  },
  {
    id: "stamp",
    kind: "stamp",
    file: "postage-stamp-1960-cpa-2487.jpg",
    nameKey: "extraStampName",
    aboutKey: "extraStampAbout"
  },
  {
    id: "tbilisi",
    section: "decree-1956",
    kind: "photo",
    file: "photocard-tbilisi-1956.jpg",
    nameKey: "extraTbilisiName",
    aboutKey: "extraTbilisiAbout",
    whereKey: "extraWhere1956"
  },
  {
    id: "lenin-film",
    section: "decree-1989",
    kind: "cover",
    nameKey: "extraFilmName",
    aboutKey: "extraFilmAbout",
    whereKey: "extraWhere1989"
  }
];

var EXTRA_PRIZES = [
  {
    id: "souvenir-pin",
    file: "souvenir-pin-peace-congress-1973.jpg",
    nameKey: "extraBadgeName",
    aboutKey: "extraBadgeAbout"
  },
  {
    id: "card",
    file: "postcard-peace-congress-1973.jpg",
    nameKey: "extraCardName",
    aboutKey: "extraCardAbout"
  }
];

var EXTRA_BOX = {
  disc: [80, 80],
  stamp: [80, 104],
  photo: [104, 78],
  cover: [78, 108]
};

var extraState = { seen: {} };
var extraOpenId = "";

function extraEsc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function extraDropLegacy() {
  try {
    localStorage.removeItem(EXTRA_STORE);
    localStorage.removeItem("laureates-shelf");
  } catch (err) {}
}

function extraLoad() {
  extraState = { seen: {} };
  try {
    var raw = JSON.parse(sessionStorage.getItem(EXTRA_STORE) || "null");
    if (raw && raw.seen && typeof raw.seen === "object") extraState.seen = raw.seen;
    if (raw && (raw.prize === "souvenir-pin" || raw.prize === "badge" || raw.prize === "card")) {
      extraState.prize = raw.prize === "badge" ? "souvenir-pin" : raw.prize;
    }
  } catch (err) {}
}

function extraSave() {
  try {
    sessionStorage.setItem(EXTRA_STORE, JSON.stringify({
      seen: extraState.seen,
      prize: extraState.prize || ""
    }));
  } catch (err) {}
}

function extraForget() {
  extraDropLegacy();
  try { sessionStorage.removeItem(EXTRA_STORE); } catch (err) {}
}

function extraOwned(item) {
  if (!item.section) return true;
  return !!extraState.seen[item.section];
}

function extraOwnedCount() {
  var n = 0;
  for (var i = 0; i < EXTRA_ITEMS.length; i++) {
    if (extraOwned(EXTRA_ITEMS[i])) n++;
  }
  return n;
}

var extraQueue = [];
var extraToastTimer = 0;
var extraToastOn = false;
var extraToastCurrent = null;

function extraMarkSection(id, quiet) {
  if (!id || extraState.seen[id]) return;
  var wasComplete = extraOwnedCount() === EXTRA_ITEMS.length;
  extraState.seen[id] = true;
  var finished = !wasComplete && extraOwnedCount() === EXTRA_ITEMS.length;
  var prize = finished ? extraEnsurePrize() : null;
  extraSave();
  syncExtra();
  if (quiet) return;
  var i;
  for (i = 0; i < EXTRA_ITEMS.length; i++) {
    if (EXTRA_ITEMS[i].section === id) extraEnqueue(EXTRA_ITEMS[i]);
  }
  if (prize) extraEnqueue(prize);
}

function extraPrize() {
  var i;
  for (i = 0; i < EXTRA_PRIZES.length; i++) {
    if (EXTRA_PRIZES[i].id === extraState.prize) return EXTRA_PRIZES[i];
  }
  return null;
}

function extraEnsurePrize() {
  var found = extraPrize();
  if (found) return found;
  var pick = EXTRA_PRIZES[Math.floor(Math.random() * EXTRA_PRIZES.length)];
  extraState.prize = pick.id;
  extraSave();
  return pick;
}

function extraEmptySvg(kind) {
  var box = EXTRA_BOX[kind] || [80, 104];
  var w = box[0];
  var h = box[1];
  return (
    '<svg viewBox="0 0 ' + w + " " + h + '" aria-hidden="true">' +
    '<rect x="3" y="3" width="' + (w - 6) + '" height="' + (h - 6) + '" fill="#fff" stroke="#bdbdbd" stroke-width="1" stroke-dasharray="3 3"/>' +
    "</svg>"
  );
}

function extraObjectSvg(kind) {
  if (kind === "disc") {
    return (
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<circle cx="40" cy="40" r="36" fill="#1a1a1a"/>' +
      '<circle cx="40" cy="40" r="28" fill="none" stroke="#3a3a3a" stroke-width="0.7"/>' +
      '<circle cx="40" cy="40" r="22" fill="none" stroke="#3a3a3a" stroke-width="0.7"/>' +
      '<circle cx="40" cy="40" r="14" fill="#f3efe6"/>' +
      '<circle cx="40" cy="40" r="2.1" fill="#1a1a1a"/>' +
      "</svg>"
    );
  }
  if (kind === "cover") {
    return (
      '<svg viewBox="0 0 78 108" aria-hidden="true">' +
      '<rect x="4" y="2" width="70" height="104" fill="#f2c940" stroke="#1a1a1a" stroke-width="1.25"/>' +
      '<text x="39" y="48" text-anchor="middle" font-family="Georgia, Palatino, serif" font-size="11" font-style="italic" fill="#c4202a">Good Bye,</text>' +
      '<text x="39" y="66" text-anchor="middle" font-family="Georgia, Palatino, serif" font-size="13" font-style="italic" fill="#c4202a">Lenin!</text>' +
      "</svg>"
    );
  }
  return extraEmptySvg(kind);
}

function extraPutFigure(host, file) {
  var img = document.createElement("img");
  img.src = EXTRA_FIG + file;
  img.alt = "";
  host.appendChild(img);
}

function extraAppendSlot(board, item, owned) {
  var open = extraOpenId === item.id;
  var mount = document.createElement("div");
  mount.className = "extra-mount";
  var slot = document.createElement("button");
  slot.type = "button";
  slot.className = "extra-slot" + (owned ? " is-owned" : " is-locked");
  slot.setAttribute("aria-label", t(item.nameKey));
  slot.setAttribute("data-extra-slot", item.id);
  slot.setAttribute("aria-expanded", open ? "true" : "false");
  slot.setAttribute("aria-controls", "extra-tip-" + item.id);
  if (item.file) extraPutFigure(slot, item.file);
  else slot.innerHTML = extraObjectSvg(item.kind);
  mount.appendChild(slot);

  var tip = document.createElement(!owned && item.section ? "a" : "div");
  tip.className = "extra-tip";
  tip.id = "extra-tip-" + item.id;
  tip.setAttribute("role", "tooltip");
  tip.hidden = !open;
  if (!owned && item.section) tip.href = "#" + item.section;
  var tipName = document.createElement("p");
  tipName.className = "extra-tip-name";
  tipName.textContent = t(item.nameKey);
  var about = document.createElement("p");
  about.className = "extra-tip-about";
  about.textContent = t(owned ? item.aboutKey : item.whereKey);
  tip.appendChild(tipName);
  tip.appendChild(about);
  if (owned && item.href) {
    var link = document.createElement("a");
    link.href = item.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = t("extraListen");
    tip.appendChild(link);
  }
  mount.appendChild(tip);
  board.appendChild(mount);
}

function renderExtra() {
  var root = document.getElementById("extra-case");
  if (!root) return;
  var awarded = extraOwnedCount() === EXTRA_ITEMS.length && EXTRA_ITEMS.length > 0;
  var prize = extraEnsurePrize();
  root.textContent = "";

  var board = document.createElement("div");
  board.className = "extra-board";
  extraAppendSlot(board, {
    id: "prize",
    kind: "photo",
    section: "",
    file: prize.file,
    nameKey: prize.nameKey,
    aboutKey: prize.aboutKey,
    whereKey: "extraWherePrize"
  }, awarded);
  EXTRA_ITEMS.forEach(function (item) {
    extraAppendSlot(board, item, extraOwned(item));
  });
  root.appendChild(board);
}

function extraToastHost() {
  var host = document.getElementById("extra-toast");
  if (host) return host;
  host = document.createElement("div");
  host.id = "extra-toast";
  host.className = "extra-toast";
  host.setAttribute("role", "status");
  host.setAttribute("aria-live", "polite");
  host.hidden = true;
  document.body.appendChild(host);
  return host;
}

function extraPaintToast(item) {
  var host = extraToastHost();
  var icon = item.file
    ? '<img src="' + EXTRA_FIG + item.file + '" alt="">'
    : extraObjectSvg(item.kind);
  host.innerHTML =
    '<div class="extra-toast-icon">' + icon + "</div>" +
    '<div class="extra-toast-copy">' +
    '<p class="extra-toast-kicker">' + extraEsc(t("extraUnlocked")) + "</p>" +
    '<p class="extra-toast-name">' + extraEsc(t(item.nameKey)) + "</p>" +
    "</div>";
}

function extraEnqueue(item) {
  extraQueue.push(item);
  if (!extraToastOn) extraShowNext();
}

function extraShowNext() {
  if (extraToastTimer) {
    clearTimeout(extraToastTimer);
    extraToastTimer = 0;
  }
  var item = extraQueue.shift();
  var host = extraToastHost();
  if (!item) {
    extraToastOn = false;
    extraToastCurrent = null;
    host.hidden = true;
    host.classList.remove("is-out");
    return;
  }
  extraToastOn = true;
  extraToastCurrent = item;
  host.classList.remove("is-out");
  extraPaintToast(item);
  host.hidden = false;
  extraToastTimer = setTimeout(function () {
    host.classList.add("is-out");
    extraToastTimer = setTimeout(extraShowNext, 320);
  }, 4200);
}

function syncExtra() {
  renderExtra();
  if (extraToastCurrent && extraToastOn) extraPaintToast(extraToastCurrent);
}

function watchExtraSections() {
  var ids = [];
  EXTRA_ITEMS.forEach(function (item) {
    if (item.section === "decree-1949" && ids.indexOf(item.section) === -1) {
      ids.push(item.section);
    }
  });
  if (!("IntersectionObserver" in window)) {
    ids.forEach(function (id) { extraMarkSection(id, true); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) extraMarkSection(entry.target.id);
    });
  }, { threshold: 0 });
  ids.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

function resetExtra() {
  extraState = { seen: {} };
  extraOpenId = "";
  extraQueue = [];
  extraToastOn = false;
  extraToastCurrent = null;
  if (extraToastTimer) {
    clearTimeout(extraToastTimer);
    extraToastTimer = 0;
  }
  var host = document.getElementById("extra-toast");
  if (host) {
    host.hidden = true;
    host.classList.remove("is-out");
  }
  extraForget();
  syncExtra();
}

document.addEventListener("click", function (event) {
  var slot = event.target.closest("[data-extra-slot]");
  if (slot && slot.tagName === "BUTTON") {
    var id = slot.getAttribute("data-extra-slot");
    extraOpenId = extraOpenId === id ? "" : id;
    syncExtra();
    var next = document.querySelector('[data-extra-slot="' + id + '"]');
    if (next) next.focus();
    return;
  }
  if (event.target.closest(".extra-tip")) return;
  if (!extraOpenId) return;
  extraOpenId = "";
  syncExtra();
});

document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape" || !extraOpenId) return;
  extraOpenId = "";
  syncExtra();
});

function initExtra() {
  extraDropLegacy();
  extraLoad();
  var reset = document.getElementById("dev-extra-reset");
  if (reset) reset.addEventListener("click", resetExtra);
  watchExtraSections();
  syncExtra();
}

initExtra();
