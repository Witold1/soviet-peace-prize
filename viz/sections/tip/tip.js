const tip = document.getElementById("tip");
const tipArm = document.getElementById("tip-arm");
let current = null;
let pinned = false;
// Touch/pen: first tap highlights only; second tap on the same mark opens the tip.
let armed = false;
let lastPointerType = "mouse";
let ignoreClick = false;
let touchPending = null;
let touchStartX = 0;
let touchStartY = 0;
const TOUCH_SLOP = 12;
const ARM_PAD = 2;
const ARM_MIN = 12;

function formatCoord(value) {
  return String(Math.round(value * 100000) / 100000);
}

function appendWikiLink(person) {
  const url = wikiFor(person);
  const hintText = wikiHint(person);
  if (!url || !hintText) return;
  const hint = document.createElement("a");
  hint.className = "linkhint";
  hint.href = url;
  hint.target = "_blank";
  hint.rel = "noopener noreferrer";
  hint.textContent = hintText;
  tip.appendChild(hint);
}

function portraitSrc(person) {
  if (person == null || person.i == null) return "";
  var portraits = typeof PORTRAITS === "object" && PORTRAITS ? PORTRAITS : null;
  if (portraits && portraits[person.i]) return portraits[person.i];
  var ghosts = typeof GHOST_PORTRAITS === "object" && GHOST_PORTRAITS ? GHOST_PORTRAITS : null;
  if (ghosts && ghosts[person.i]) return ghosts[person.i];
  return "";
}

function fillTip(person, options) {
  tip.replaceChildren();
  tip.classList.remove("has-faces");
  var withPortrait = !(options && options.skipPortrait);
  var src = withPortrait ? portraitSrc(person) : "";
  if (src) {
    tip.classList.add("has-portrait");
    var face = document.createElement("div");
    face.className = "face";
    var img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.draggable = false;
    img.setAttribute("aria-hidden", "true");
    face.appendChild(img);
    tip.appendChild(face);
  } else {
    tip.classList.remove("has-portrait");
  }
  const name = document.createElement("div");
  name.className = "name";
  name.textContent = personName(person);
  tip.appendChild(name);
  const alt = personAlt(person);
  if (alt) {
    const native = document.createElement("div");
    native.className = "ru";
    native.textContent = alt;
    tip.appendChild(native);
  }
  const lifeLine = typeof tipLifeDatesLine === "function" ? tipLifeDatesLine(person) : "";
  if (lifeLine) {
    const life = document.createElement("div");
    life.className = "meta";
    life.textContent = lifeLine;
    tip.appendChild(life);
  }
  const prize = document.createElement("div");
  prize.className = "meta";
  prize.textContent = tipPrizeLine(person);
  tip.appendChild(prize);
  const quote = typeof tipOccupationLine === "function"
    ? tipOccupationLine(person)
    : "";
  if (quote) {
    const ukaz = document.createElement("div");
    ukaz.className = "work";
    ukaz.textContent = quote;
    tip.appendChild(ukaz);
  }
  const placeLine = typeof tipBornAffiliatedLine === "function"
    ? tipBornAffiliatedLine(person)
    : "";
  if (placeLine) {
    const place = document.createElement("div");
    place.className = "meta";
    place.textContent = placeLine;
    tip.appendChild(place);
  }
  if (person.age != null && person.age !== "") {
    const age = document.createElement("div");
    age.className = "meta";
    age.textContent = agePhrase(person.age);
    tip.appendChild(age);
  }
  appendWikiLink(person);
}

function placeTip(x, y) {
  tip.hidden = false;
  tip.style.left = "0px";
  tip.style.top = "0px";
  const rect = tip.getBoundingClientRect();
  const pad = 14;
  let left = x + pad;
  let top = y + pad;
  if (left + rect.width > window.innerWidth - 8) left = Math.max(8, x - rect.width - pad);
  if (top + rect.height > window.innerHeight - 8) top = Math.max(8, y - rect.height - pad);
  tip.style.left = left + "px";
  tip.style.top = top + "px";
}

function markFrom(target) {
  if (!target || !target.closest) return null;
  return target.closest("[data-mark]");
}

function insideTip(target) {
  return !!(target && tip.contains(target));
}

function placeTipStep() {
  var block = document.getElementById("map-seq-block");
  return block ? Number(block.getAttribute("data-step") || 2) : 2;
}

function placeTipPeople(group) {
  var people = group.people || [];
  if (group.birthPeople || group.pravdaPeople) {
    var step = placeTipStep();
    if (step >= 3) {
      people = group.pravdaPeople && group.pravdaPeople.length
        ? group.pravdaPeople
        : people;
    } else {
      people = group.birthPeople && group.birthPeople.length
        ? group.birthPeople
        : people;
    }
  }
  return people;
}

function placeTipMode(group) {
  if (!(group.birthPeople || group.pravdaPeople || group.packTip)) return null;
  return placeTipStep() >= 3 ? "affiliation" : "birth";
}

function fillPlaceTip(group) {
  var people = placeTipPeople(group);
  var mode = placeTipMode(group);

  // Region/country packs always stay a list tip - even for a single laureate.
  if (people.length === 1 && !group.packTip) {
    fillTip(people[0]);
    const born = document.createElement("div");
    born.className = "meta";
    born.textContent = bornLine(birthPlaceText(people[0]) || group.label);
    tip.querySelector(".name").insertAdjacentElement("afterend", born);
    return;
  }

  tip.classList.remove("has-portrait");
  tip.classList.remove("has-faces");
  tip.replaceChildren();
  const name = document.createElement("div");
  name.className = "name";
  name.textContent = group.label;
  tip.appendChild(name);
  const meta = document.createElement("div");
  meta.className = "meta";
  meta.textContent = group.packTip && typeof groupPackMeta === "function"
    ? groupPackMeta(people.length, mode)
    : groupBorn(people.length);
  tip.appendChild(meta);
  if (group.packTip && appendPackFaces(people)) return;
  const list = document.createElement("div");
  list.className = "work";
  const names = people.map(personName);
  const shown = names.slice(0, 8);
  list.textContent = shown.join(", ") + (names.length > shown.length ? moreNames(names.length - shown.length) : "");
  tip.appendChild(list);
}

function appendPackFaces(people) {
  var faces = document.createElement("div");
  faces.className = "faces";
  people.forEach(function (person) {
    var src = portraitSrc(person);
    if (!src) return;
    var label = personName(person);
    var face = document.createElement("div");
    face.className = "face";
    face.title = label;
    var img = document.createElement("img");
    img.src = src;
    img.alt = label;
    img.draggable = false;
    face.appendChild(img);
    faces.appendChild(face);
  });
  if (!faces.childElementCount) return false;
  tip.classList.add("has-faces");
  tip.appendChild(faces);
  return true;
}

function isMapSquareMark(mark) {
  return !!(
    mark &&
    (mark.classList.contains("map-square-dot") ||
      mark.classList.contains("map-squares-tile") ||
      mark.classList.contains("map-seq-fly-dot"))
  );
}

function restoreMark(mark) {
  if (
    mark.dataset.kind === "medal" ||
    mark.dataset.kind === "portrait" ||
    mark.dataset.kind === "announce" ||
    mark.dataset.kind === "announce-note"
  ) {
    mark.classList.remove("is-hot");
    if (mark.dataset.kind === "announce") {
      var root = mark.closest("#announce-chart") || mark.closest(".announce-marks");
      if (root) {
        var coldLink = root.querySelector('.announce-link[data-announce="' + mark.dataset.announce + '"]');
        if (coldLink) coldLink.classList.remove("is-hot");
        var coldPrize = root.querySelector('.announce-prize-mark[data-announce="' + mark.dataset.announce + '"]');
        if (coldPrize) coldPrize.classList.remove("is-hot");
      }
    }
    var tile = mark.querySelector(".tile");
    if (tile && tile.dataset.fill) tile.style.background = tile.dataset.fill;
    return;
  }
  // Map packs/dots: class-only highlight - do not rewrite fill/stroke (that
  // turned open dots muddy gray against regional tile colors on phone).
  if (isMapSquareMark(mark)) {
    mark.classList.remove("is-hot");
    return;
  }
  mark.setAttribute("fill", mark.dataset.fill);
  mark.setAttribute("stroke", mark.dataset.stroke || "none");
}

function isTouchPointer(type) {
  return type === "touch" || type === "pen";
}

function hideTipPanel() {
  tip.hidden = true;
  tip.classList.remove("has-portrait");
  tip.classList.remove("has-faces");
}

function clearArmReticle() {
  if (!tipArm) return;
  tipArm.hidden = true;
}

function showArmReticle(mark) {
  if (!tipArm || !mark) return;
  var r = mark.getBoundingClientRect();
  var side = Math.max(r.width, r.height, ARM_MIN) + ARM_PAD * 2;
  tipArm.style.width = side + "px";
  tipArm.style.height = side + "px";
  tipArm.style.left = r.left + r.width / 2 - side / 2 + "px";
  tipArm.style.top = r.top + r.height / 2 - side / 2 + "px";
  tipArm.hidden = false;
}

function highlightMark(mark) {
  if (current && current !== mark) restoreMark(current);
  current = mark;
  if (mark.dataset.kind === "announce") {
    mark.classList.add("is-hot");
    var hotRoot = mark.closest("#announce-chart") || mark.closest(".announce-marks");
    if (hotRoot) {
      var hotLink = hotRoot.querySelector('.announce-link[data-announce="' + mark.dataset.announce + '"]');
      if (hotLink) hotLink.classList.add("is-hot");
      var hotPrize = hotRoot.querySelector('.announce-prize-mark[data-announce="' + mark.dataset.announce + '"]');
      if (hotPrize) hotPrize.classList.add("is-hot");
    }
    return;
  }
  if (mark.dataset.kind === "announce-note") {
    mark.classList.add("is-hot");
    return;
  }
  if (mark.dataset.kind === "medal" || mark.dataset.kind === "portrait") {
    mark.classList.add("is-hot");
    var tile = mark.querySelector(".tile");
    if (tile && tile.dataset.hot) tile.style.background = tile.dataset.hot;
    return;
  }
  if (isMapSquareMark(mark)) {
    mark.classList.add("is-hot");
    return;
  }
  mark.setAttribute("fill", mark.dataset.hot);
  mark.setAttribute("stroke", "#000");
  if (!mark.getAttribute("stroke-width")) mark.setAttribute("stroke-width", "1.25");
  mark.setAttribute("vector-effect", "non-scaling-stroke");
}

function fillTipFor(mark) {
  if (mark.dataset.kind === "announce") {
    if (typeof fillAnnounceTip === "function") {
      fillAnnounceTip(ANNOUNCE_EVENTS[Number(mark.dataset.announce)]);
    }
    return;
  }
  if (mark.dataset.kind === "announce-note") {
    if (typeof fillAnnounceNoteTip === "function") {
      fillAnnounceNoteTip(mark.dataset.note);
    }
    return;
  }
  var onWall = mark.dataset.kind === "medal" || mark.dataset.kind === "portrait" || mark.dataset.kind === "empty";
  if (mark.dataset.g) fillPlaceTip(PLACE_GROUPS[Number(mark.dataset.g)]);
  else fillTip(PEOPLE[Number(mark.dataset.i)], { skipPortrait: onWall });
}

function activate(mark, x, y) {
  armed = false;
  clearArmReticle();
  highlightMark(mark);
  fillTipFor(mark);
  placeTip(x, y);
}

function armMark(mark) {
  pinned = false;
  armed = true;
  hideTipPanel();
  if (current && current !== mark) restoreMark(current);
  current = mark;
  showArmReticle(mark);
}

function deactivate(mark) {
  if (mark && current !== mark) return;
  if (current) restoreMark(current);
  current = null;
  pinned = false;
  armed = false;
  clearArmReticle();
  hideTipPanel();
}

document.body.addEventListener("pointerover", function (event) {
  if (isTouchPointer(event.pointerType)) return;
  // After a touch, browsers may synthesize mouse pointerover; do not treat
  // that as hover or it opens/closes the tip and resets the two-tap arm.
  if (isTouchPointer(lastPointerType)) return;
  if (insideTip(event.target)) return;
  if (pinned || armed) return;
  const mark = markFrom(event.target);
  if (!mark) return;
  activate(mark, event.clientX, event.clientY);
});

document.body.addEventListener("pointermove", function (event) {
  if (isTouchPointer(event.pointerType)) return;
  if (isTouchPointer(lastPointerType)) return;
  if (!current || pinned || armed || tip.hidden || insideTip(event.target)) return;
  placeTip(event.clientX, event.clientY);
});

document.body.addEventListener("pointerout", function (event) {
  if (isTouchPointer(event.pointerType)) return;
  if (isTouchPointer(lastPointerType)) return;
  const toTip = insideTip(event.relatedTarget);
  const mark = markFrom(event.target);
  if (mark) {
    const next = markFrom(event.relatedTarget);
    if (next === mark || toTip || pinned || armed) return;
    deactivate(mark);
    return;
  }
  if (insideTip(event.target) && !toTip && !markFrom(event.relatedTarget) && !pinned && !armed) {
    deactivate(current);
  }
});

document.body.addEventListener("focusin", function (event) {
  // Tap-focus on touch must not open the tip; two-tap handles that.
  if (isTouchPointer(lastPointerType)) return;
  if (insideTip(event.target)) return;
  if (pinned || armed) return;
  const mark = markFrom(event.target);
  if (!mark) return;
  const rect = mark.getBoundingClientRect();
  activate(mark, rect.left + rect.width / 2, rect.top);
});

document.body.addEventListener("focusout", function (event) {
  if (isTouchPointer(lastPointerType)) return;
  if (insideTip(event.relatedTarget) || pinned || armed) return;
  const mark = markFrom(event.target);
  if (!mark) return;
  deactivate(mark);
});

function pinFromEvent(event) {
  // Portrait tips often cover the mark; a press on the tip should pin, not no-op.
  if (insideTip(event.target)) {
    if (current) {
      pinned = true;
      armed = false;
    }
    return true;
  }
  const mark = markFrom(event.target);
  if (mark) {
    pinned = true;
    activate(mark, event.clientX, event.clientY);
    return true;
  }
  return false;
}

function touchTapAt(mark, x, y) {
  // Second tap on the armed mark: open and pin the tip.
  if (armed && current === mark) {
    pinned = true;
    activate(mark, x, y);
    return;
  }
  // Tip already open on this mark: keep it pinned.
  if (pinned && current === mark && !tip.hidden) return;
  // First tap (or a different mark): highlight only.
  armMark(mark);
}

function clearTouchPending() {
  touchPending = null;
}

// Touch/pen: two-tap open. Commit on pointerup so a scroll drag (moved past
// slop) never arms or opens a tip. Ignore the synthetic click after.
document.body.addEventListener("pointerdown", function (event) {
  lastPointerType = event.pointerType || "mouse";
  if (!isTouchPointer(event.pointerType)) return;
  if (insideTip(event.target)) {
    if (current) {
      pinned = true;
      armed = false;
    }
    clearTouchPending();
    return;
  }
  const mark = markFrom(event.target);
  if (!mark) {
    clearTouchPending();
    if (pinned || current || armed) deactivate(current);
    return;
  }
  touchPending = mark;
  touchStartX = event.clientX;
  touchStartY = event.clientY;
});

document.body.addEventListener("pointermove", function (event) {
  if (!touchPending || !isTouchPointer(event.pointerType)) return;
  var dx = event.clientX - touchStartX;
  var dy = event.clientY - touchStartY;
  if (dx * dx + dy * dy > TOUCH_SLOP * TOUCH_SLOP) clearTouchPending();
});

document.body.addEventListener("pointerup", function (event) {
  if (!isTouchPointer(event.pointerType)) return;
  var mark = touchPending;
  clearTouchPending();
  if (!mark) return;
  // Finger may have left the mark; still treat as a tap on the pressed target.
  touchTapAt(mark, event.clientX, event.clientY);
  // Swallow the synthetic click so it cannot open on the first tap.
  ignoreClick = true;
});

document.body.addEventListener("pointercancel", function (event) {
  if (!isTouchPointer(event.pointerType)) return;
  clearTouchPending();
});

// Drop an armed highlight if the page moves - scroll was the intent, not a tip.
window.addEventListener("scroll", function () {
  if (touchPending) clearTouchPending();
  if (armed && !pinned) deactivate(current);
}, true);

document.body.addEventListener("click", function (event) {
  if (ignoreClick) {
    ignoreClick = false;
    return;
  }
  if (pinFromEvent(event)) return;
  if (pinned || current || armed) deactivate(current);
});

document.body.addEventListener("keydown", function (event) {
  if (event.key !== "Escape") return;
  if (current || pinned || armed) {
    event.preventDefault();
    deactivate(current);
  }
});
