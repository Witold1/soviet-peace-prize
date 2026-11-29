function stripMethodChrome(item) {
  item.querySelectorAll(".meth-clamp-slot, .meth-clamp-more").forEach(function (node) {
    node.remove();
  });
}

function createMethodMore() {
  var more = document.createElement("span");
  more.className = "meth-clamp-more";
  more.setAttribute("aria-hidden", "true");
  more.textContent = "\u2026 >";
  return more;
}

function methodTextNodes(root) {
  var nodes = [];
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  var node;
  while ((node = walker.nextNode())) nodes.push(node);
  return nodes;
}

function methodTextLength(root) {
  return methodTextNodes(root).reduce(function (sum, node) {
    return sum + node.nodeValue.length;
  }, 0);
}

function methodFits(item) {
  return item.scrollHeight <= item.clientHeight + 1;
}

/** Keep the first `len` characters of text nodes, then append the “… >” marker inline. */
function applyMethodLen(item, fullHtml, len) {
  item.innerHTML = fullHtml;
  var kept = 0;
  methodTextNodes(item).forEach(function (node) {
    var value = node.nodeValue;
    var size = value.length;
    if (kept >= len) {
      node.nodeValue = "";
      return;
    }
    if (kept + size <= len) {
      kept += size;
      return;
    }
    node.nodeValue = value.slice(0, len - kept);
    kept = len;
  });
  item.appendChild(createMethodMore());
}

function truncateMethodItem(item, fullHtml) {
  var probe = document.createElement("div");
  probe.innerHTML = fullHtml;
  var fullLen = methodTextLength(probe);
  var fullText = probe.textContent;
  var lo = 0;
  var hi = fullLen;
  var best = 0;

  while (lo <= hi) {
    var mid = (lo + hi) >> 1;
    applyMethodLen(item, fullHtml, mid);
    if (methodFits(item)) {
      best = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  // Prefer a word boundary so “… >” follows a whole word, not a mid-word cut.
  var cut = best;
  if (cut > 0 && cut < fullText.length && !/\s/.test(fullText.charAt(cut))) {
    var prevSpace = fullText.lastIndexOf(" ", cut - 1);
    if (prevSpace > Math.floor(cut * 0.5)) cut = prevSpace;
  }
  while (cut > 0 && /\s/.test(fullText.charAt(cut - 1))) cut -= 1;

  applyMethodLen(item, fullHtml, cut);
  if (!methodFits(item)) applyMethodLen(item, fullHtml, best);
}

function captureOrRestoreMethodFull(item) {
  var hasChrome = !!item.querySelector(".meth-clamp-more, .meth-clamp-slot");
  // Fresh from i18n (no chrome): re-capture. Otherwise restore the stored full HTML.
  if (!hasChrome || item.dataset.methFull == null) {
    stripMethodChrome(item);
    item.dataset.methFull = item.innerHTML;
  } else {
    item.innerHTML = item.dataset.methFull;
  }
  return item.dataset.methFull;
}

function markMethodClamp() {
  document.querySelectorAll(".methodology li").forEach(function (item) {
    var fullHtml = captureOrRestoreMethodFull(item);
    var open = item.classList.contains("is-open");

    if (open) {
      item.classList.add("is-clamped");
      item.setAttribute("aria-expanded", "true");
      item.tabIndex = 0;
      item.setAttribute("role", "button");
      return;
    }

    item.classList.remove("is-clamped");
    var overflows = item.scrollHeight > item.clientHeight + 1;
    if (!overflows) {
      item.tabIndex = -1;
      item.removeAttribute("role");
      item.setAttribute("aria-expanded", "false");
      return;
    }

    truncateMethodItem(item, fullHtml);
    item.classList.add("is-clamped");
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-expanded", "false");
  });
}

function syncMethod() {
  markMethodClamp();
}

function toggleMethodItem(item) {
  if (!item.classList.contains("is-clamped") && !item.classList.contains("is-open")) return;
  item.classList.toggle("is-open");
  item.setAttribute("aria-expanded", item.classList.contains("is-open") ? "true" : "false");
  markMethodClamp();
}

(function () {
  var method = document.querySelector(".methodology");
  if (!method) return;

  method.addEventListener("click", function (event) {
    if (event.target.closest("a")) return;
    var item = event.target.closest("li");
    if (!item || !method.contains(item)) return;
    toggleMethodItem(item);
  });

  method.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (event.target.closest("a")) return;
    var item = event.target.closest("li");
    if (!item || !method.contains(item)) return;
    event.preventDefault();
    toggleMethodItem(item);
  });

  syncMethod();
  window.addEventListener("resize", syncMethod);
})();
