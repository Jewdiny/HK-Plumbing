/* HK Plumbing — Projects page: filtering + lightbox
   (shared nav/scroll/year handled by main.js) */
(function () {
  "use strict";

  /* ---- Filters ---- */
  var grid = document.getElementById("grid");
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
  var filters = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var noResults = document.getElementById("noResults");

  // Show counts on each filter button
  filters.forEach(function (btn) {
    var f = btn.getAttribute("data-filter");
    var n = f === "all" ? cards.length : cards.filter(function (c) {
      return c.getAttribute("data-category") === f;
    }).length;
    var span = document.createElement("span");
    span.className = "count";
    span.textContent = "(" + n + ")";
    btn.appendChild(span);
  });

  function applyFilter(f) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = f === "all" || card.getAttribute("data-category") === f;
      card.style.display = match ? "" : "none";
      if (match) shown++;
    });
    noResults.style.display = shown === 0 ? "block" : "none";
  }

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  /* ---- Lightbox ---- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbLoc = document.getElementById("lbLoc");
  var lbCat = document.getElementById("lbCat");
  var lbCounter = document.getElementById("lbCounter");
  var current = 0;

  function visibleCards() {
    return cards.filter(function (c) { return c.style.display !== "none"; });
  }

  function decode(s) {
    var t = document.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  }

  function openAt(index) {
    var list = visibleCards();
    if (!list.length) return;
    current = (index + list.length) % list.length;
    var card = list[current];
    lbImg.src = card.getAttribute("data-img");
    lbImg.alt = decode(card.getAttribute("data-title"));
    lbTitle.innerHTML = card.getAttribute("data-title");
    lbLoc.textContent = card.getAttribute("data-location");
    lbCat.innerHTML = card.getAttribute("data-cat-label");
    lbCounter.textContent = (current + 1) + " / " + list.length;
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      openAt(visibleCards().indexOf(card));
    });
  });

  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { openAt(current - 1); });
  document.getElementById("lbNext").addEventListener("click", function () { openAt(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") openAt(current - 1);
    else if (e.key === "ArrowRight") openAt(current + 1);
  });
})();
