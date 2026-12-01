// Long section titles: drag sideways with a mouse to read the rest.
// A finger uses the browser's own overflow pan. Driving scrollLeft from
// pointermove sits a frame behind the finger on iPhone.

(function () {
  var drag = null;

  function move(event) {
    if (!drag || event.pointerId !== drag.id) return;
    var dx = event.clientX - drag.x;
    if (Math.abs(dx) > 3) drag.moved = true;
    drag.el.scrollLeft = drag.left - dx;
    if (drag.moved) event.preventDefault();
  }

  function end(event) {
    if (!drag) return;
    if (event && event.pointerId != null && event.pointerId !== drag.id) return;
    drag.el.classList.remove("is-dragging");
    try { drag.el.releasePointerCapture(drag.id); } catch (err) {}
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerup", end);
    document.removeEventListener("pointercancel", end);
    if (drag.moved) {
      var block = function (click) {
        click.preventDefault();
        click.stopPropagation();
        document.removeEventListener("click", block, true);
      };
      document.addEventListener("click", block, true);
      window.setTimeout(function () {
        document.removeEventListener("click", block, true);
      }, 0);
    }
    drag = null;
  }

  document.addEventListener("pointerdown", function (event) {
    if (event.button) return;
    if (event.pointerType && event.pointerType !== "mouse") return;
    var h2 = event.target.closest(".figcap h2");
    if (!h2 || h2.scrollWidth <= h2.clientWidth + 1) return;
    drag = {
      el: h2,
      x: event.clientX,
      left: h2.scrollLeft,
      id: event.pointerId,
      moved: false
    };
    try { h2.setPointerCapture(event.pointerId); } catch (err) {}
    h2.classList.add("is-dragging");
    document.addEventListener("pointermove", move, { passive: false });
    document.addEventListener("pointerup", end);
    document.addEventListener("pointercancel", end);
  });
})();
