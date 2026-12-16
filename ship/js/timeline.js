// Timeline: the collage is pinned and builds up as the entries scroll past.
// Without this script the whole collage and every entry still show.

(function () {
  var section = document.querySelector(".timeline-section");
  if (!section) return;

  var head = section.querySelector(".timeline-head");
  var scene = section.querySelector(".scene");
  var items = Array.prototype.slice.call(section.querySelectorAll(".timeline li"));
  var last = items.length - 1;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var wide = window.matchMedia("(min-width: 1060px)");
  var disc = section.querySelector(".disc");
  var year = section.querySelector(".year");
  var hospital = section.querySelector(".hospital");
  var postcard = section.querySelector(".postcard");
  var soldier = section.querySelector(".soldier");

  // "2011" sits mid-year, "2024-03" mid-month, "2024-02-15" on the day
  var dates = items.map(function (li) {
    var d = li.querySelector("time").getAttribute("datetime").split("-").map(Number);
    if (d.length === 1) return d[0] + 0.5;
    return d[0] + (d[1] - 1 + (d[2] ? d[2] / 31 : 0.5)) / 12;
  });

  section.classList.add("is-live");

  // One row per entry, so nothing on the two sides looks simultaneous
  items.forEach(function (li, i) {
    li.style.gridRow = i + 1;
    if (dates[i + 1] - dates[i] > 1.9) li.classList.add("gap");
  });

  function clamp(x) {
    return Math.max(0, Math.min(1, x));
  }

  // 0 to 1 as t goes from a to b, slowing toward the end
  function rise(t, a, b) {
    return 1 - Math.pow(1 - clamp((t - a) / (b - a)), 3);
  }

  function place(el, x, y, scale) {
    el.style.transform = "translate(" + x + "%, " + y + "%) scale(" + scale + ")";
  }

  function draw() {
    // t is the current entry's number plus how far along the next one is
    var line = wide.matches ? window.innerHeight * 0.42 : head.offsetHeight + scene.offsetHeight + 40;
    var tops = items.map(function (li) { return li.getBoundingClientRect().top; });
    var t = 0;
    for (var i = 0; i <= last && tops[i] <= line; i++) {
      t = i < last ? i + clamp((line - tops[i]) / (tops[i + 1] - tops[i])) : last;
    }

    // Hold the year while its entry is being read, then count on
    var n = Math.floor(t);
    var from = dates[n];
    var to = dates[Math.min(last, n + 1)];
    year.textContent = Math.floor(from + (to - from) * clamp((t - n - 0.4) / 0.6));

    if (calm.matches) {
      [disc, hospital, postcard, soldier].forEach(function (el) { el.style.transform = ""; });
      return;
    }

    var left = 1 - t / last;
    var near = wide.matches ? left : 0;
    place(disc, 0, 16 * left, 1 - 0.14 * left);
    place(soldier, 2 * near, 135 * (1 - rise(t, 0.5, 1.05)), 1 + 0.1 * near);
    place(postcard, 10 * left, 105 * (1 - rise(t, 3.3, 4.3)), 1);
    place(hospital, 3 * left, 110 * (1 - rise(t, 6.2, 7.4)), 1);
  }

  var waiting = false;
  function ask() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () {
      waiting = false;
      draw();
    });
  }

  window.addEventListener("scroll", ask, { passive: true });
  function measure() {
    section.style.setProperty("--head", head.offsetHeight + "px");
    ask();
  }

  window.addEventListener("resize", measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
  draw();
})();
