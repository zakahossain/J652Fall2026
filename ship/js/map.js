/* =========================================================
   Locator map, built with MapLibre GL JS (js/vendor).
   Base map: OpenFreeMap "Positron" style, free and with no
   API key. Data: js/map-data.js.
   ========================================================= */

(function () {
  var container = document.getElementById("map");
  var list = document.getElementById("map-list");
  if (!container || typeof MAP_POINTS === "undefined") return;

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  function popupHTML(p) {
    return (
      "<strong>" + p.name + "</strong>" +
      "<span class='pop-address'>" + p.address + "</span>" +
      "<p>" + p.detail + "</p>" +
      (p.travel ? "<p><span" + (p.travel.indexOf("TK") === 0 ? " class='tk'" : "") + ">" + p.travel + "</span></p>" : "")
    );
  }

  // Text list of the same places: for screen readers, and a
  // fallback if the map can't load
  MAP_POINTS.forEach(function (p) {
    var li = document.createElement("li");
    li.innerHTML = popupHTML(p);
    list.appendChild(li);
  });

  function showListOnly() {
    container.parentNode.hidden = true;
    var details = list.closest("details");
    if (details) details.open = true;
  }

  if (typeof maplibregl === "undefined") {
    showListOnly();
    return;
  }

  function drawMap() {
    // Frame the map around all the points
    var bounds = new maplibregl.LngLatBounds();
    MAP_POINTS.forEach(function (p) { bounds.extend([p.lng, p.lat]); });

    var map;
    try {
      map = new maplibregl.Map({
        container: "map",
        style: "https://tiles.openfreemap.org/styles/positron",
        bounds: bounds,
        fitBoundsOptions: { padding: window.innerWidth < 700
          ? { top: 35, bottom: 40, left: 30, right: 120 }
          : { top: 45, bottom: 45, left: 170, right: 235 } },
        cooperativeGestures: true,   // two fingers / Ctrl+scroll to move, so the page still scrolls
        attributionControl: { compact: true }
      });
    } catch (err) {
      showListOnly();
      return;
    }

    // If the base map can't be reached, fall back to the list
    var ready = false;
    map.on("load", function () { ready = true; });
    map.on("error", function () {
      if (!ready && !map.isStyleLoaded() && !map.getStyle()) showListOnly();
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-left");

    // Hovering previews a point; a click, tap or Enter keeps it open.
    // Each popup fades in and out 
    var FADE = 200;
    var popup = null;
    var shown = null;
    var kept = false;
    var timer;

    function show(p, el) {
      clearTimeout(timer);
      if (shown === el) return;
      close();
      popup = new maplibregl.Popup({ offset: 14, maxWidth: "280px", focusAfterOpen: false, closeOnClick: false })
        .setLngLat([p.lng, p.lat])
        .setHTML(popupHTML(p))
        .addTo(map);
      shown = el;

      var box = popup.getElement();
      box.addEventListener("mouseenter", function () { clearTimeout(timer); });
      box.addEventListener("mouseleave", hideSoon);
      // Step in before the library's own close button, which skips the fade
      box.addEventListener("click", function (e) {
        if (!e.target.closest(".maplibregl-popup-close-button")) return;
        e.stopPropagation();
        close();
      }, true);
    }

    function close() {
      clearTimeout(timer);
      if (!popup) return;
      var old = popup;
      var box = old.getElement();
      if (box.contains(document.activeElement)) shown.focus();
      box.classList.add("is-leaving");
      setTimeout(function () { old.remove(); }, calm.matches ? 0 : FADE);
      popup = null;
      shown = null;
      kept = false;
    }

    // Short delay so the pointer can move from the point into the popup
    function hideSoon() {
      clearTimeout(timer);
      timer = setTimeout(function () { if (!kept) close(); }, 200);
    }

    map.on("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    // One labeled marker per point
    MAP_POINTS.forEach(function (p) {
      var el = document.createElement("button");
      el.type = "button";
      // side: "left" puts the label on the left of the dot, so nearby labels don't collide
      el.className = "pin pin-" + p.kind + (p.side === "left" ? " pin-left" : "") + (p.minor ? " pin-minor" : "") + (p.wrap ? " pin-wrap" : "");
      el.innerHTML = "<i></i><span>" + p.label + "</span>";

      el.addEventListener("pointerenter", function (e) {
        if (e.pointerType === "mouse") show(p, el);
      });
      el.addEventListener("pointerleave", function (e) {
        if (e.pointerType === "mouse") hideSoon();
      });
      el.addEventListener("click", function (e) {
        e.stopPropagation();   // or the map counts it as a click outside the popup
        if (shown === el && kept) {
          close();
          return;
        }
        show(p, el);
        kept = true;
        // Opened from the keyboard: move focus into the popup
        if (e.detail === 0) popup.getElement().querySelector("button").focus();
      });

      var left = p.side === "left";
      new maplibregl.Marker({ element: el, anchor: left ? "right" : "left", offset: [left ? 7 : -7, 0] })
        .setLngLat([p.lng, p.lat])
        .addTo(map);

      // Set after addTo, which puts its own label on the marker
      el.setAttribute("aria-label", p.label + (p.label === p.name ? "" : ", " + p.name) + ", details");
    });
  }

  // The map trails the page a little as it scrolls in and out, and sits
  // still once most of it is on screen, so the points are easy to hit
  var frame = container.parentNode;
  var waiting = false;

  function drift() {
    waiting = false;
    var box = frame.getBoundingClientRect();
    var view = window.innerHeight;
    // Never drift while both edges show, or a gap would open
    var still = Math.max(view * 0.35, view - box.height);
    var y = 0;
    if (box.top > still) y = still - box.top;
    else if (box.bottom < view - still) y = view - still - box.bottom;
    y = Math.max(-view, Math.min(view, y)) * 0.4;
    container.style.transform = calm.matches || !y ? "" : "translateY(" + y.toFixed(1) + "px)";
  }

  function ask() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(drift);
  }

  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  drift();

  // Wait until the map is close before fetching tiles
  if (!("IntersectionObserver" in window)) {
    drawMap();
    return;
  }

  var watcher = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    watcher.disconnect();
    drawMap();
  }, { rootMargin: "1600px 0px" });
  watcher.observe(frame);
})();
