(function () {
  var stage = document.querySelector(".medal-ba-stage");
  var input = stage && stage.querySelector(".medal-ba-range");
  if (!stage || !input) return;

  function sync() {
    var pct = (Number(input.value) / 10).toFixed(1) + "%";
    stage.style.setProperty("--ba", pct);
  }

  input.addEventListener("input", sync);
  sync();
})();
