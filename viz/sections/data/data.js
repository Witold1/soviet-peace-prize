(function () {
  var root = document.getElementById("data-strips");
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll(".data-slide"));
  var dots = Array.prototype.slice.call(root.querySelectorAll(".data-slider-dots button"));
  var view = root;
  var index = 0;
  var startX = 0;
  var startY = 0;
  var tracking = false;

  function show(next) {
    if (!slides.length) return;
    index = (next + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var on = i === index;
      slide.classList.toggle("is-current", on);
      if (on) slide.removeAttribute("hidden");
      else slide.setAttribute("hidden", "");
    });
    dots.forEach(function (dot, i) {
      if (i === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  root.addEventListener("click", function (event) {
    var step = event.target.closest("[data-dir]");
    if (step && root.contains(step)) {
      show(index + Number(step.getAttribute("data-dir")));
      return;
    }
    var dot = event.target.closest(".data-slider-dots button");
    if (!dot || !root.contains(dot)) return;
    show(dots.indexOf(dot));
  });

  root.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    var button = event.target.closest("button");
    if (!button || !root.contains(button)) return;
    event.preventDefault();
    show(index + (event.key === "ArrowRight" ? 1 : -1));
    if (dots[index]) dots[index].focus();
  });

  view.addEventListener("pointerdown", function (event) {
    if (event.target.closest("button")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    startX = event.clientX;
    startY = event.clientY;
    tracking = true;
  });

  window.addEventListener("pointerup", function (event) {
    if (!tracking) return;
    tracking = false;
    var dx = event.clientX - startX;
    var dy = event.clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    show(index + (dx < 0 ? 1 : -1));
  });

  window.addEventListener("pointercancel", function () {
    tracking = false;
  });
})();
