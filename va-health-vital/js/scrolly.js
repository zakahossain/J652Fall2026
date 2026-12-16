/* =========================================================
   Scroll graphic: 139 squares, one per VA health care system.
   Source: GAO-24-106620 (count as of October 2023).

   Uses Scrollama (js/vendor/scrollama.min.js) to tell which
   text box is on screen, then adds classes to the graphic.
   The look of each step is set in css/style.css.
   ========================================================= */

(function () {
  var TOTAL = 139;       // VA health care systems
  var WITH_VITAL = 32;   // systems with a VITAL program

  // TK: After VA confirms, set this to true or false.
  // null = not yet known (the square is shown hatched).
  var DC_HAS_VITAL = null;

  var figure = document.querySelector(".scrolly-graphic");
  var grid = document.getElementById("squares");
  var steps = document.querySelectorAll(".scrolly .step");
  if (!figure || !grid) return;

  // Draw the squares: VITAL systems first, then the rest
  for (var i = 0; i < TOTAL; i++) {
    var square = document.createElement("span");
    square.className = "sq " + (i < WITH_VITAL ? "is-vital" : "is-none");
    square.style.setProperty("--i", i);
    grid.appendChild(square);
  }

  // Mark the Washington DC system
  var dcIndex = DC_HAS_VITAL === true ? WITH_VITAL - 1 : TOTAL - 1;
  var dc = grid.children[dcIndex];
  dc.classList.add("is-dc");
  if (DC_HAS_VITAL === null) dc.classList.add("is-unknown");

  // Each step adds one layer to the graphic
  var layers = ["", "show-all", "show-vital", "show-none", "show-dc"];

  function setStep(n) {
    for (var s = 1; s < layers.length; s++) {
      figure.classList.toggle(layers[s], s <= n);
    }
  }

  // If Scrollama (or JavaScript blocked) don't load: show the full picture
  if (typeof scrollama !== "function") {
    setStep(3);
    return;
  }

  // Each step switches on as its text box comes into view. On phones the
  // graphic is pinned above the text, so the trigger line is lower.
  var offset = window.matchMedia("(min-width: 1060px)").matches ? 0.4 : 0.8;

  var scroller = scrollama();
  scroller
    .setup({ step: ".scrolly .step", offset: offset })
    .onStepEnter(function (res) {
      steps.forEach(function (el) { el.classList.remove("is-active"); });
      res.element.classList.add("is-active");
      setStep(Number(res.element.dataset.step));
    })
    .onStepExit(function (res) {
      // Scrolling back up past the first box resets the graphic
      if (res.index === 0 && res.direction === "up") setStep(0);
    });

  window.addEventListener("resize", scroller.resize);
})();
