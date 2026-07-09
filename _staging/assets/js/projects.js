/* HK Plumbing — Projects page: filtering + accessible lightbox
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
  var opener = null; // element to restore focus to on close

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
    if (!lb.classList.contains("open")) opener = document.activeElement;
    current = (index + list.length) % list.length;
    var card = list[current];
    lbImg.src = card.getAttribute("data-img");
    lbImg.alt = decode(card.getAttribute("data-title"));
    lbTitle.innerHTML = card.getAttribute("data-title");
    lbLoc.textContent = card.getAttribute("data-location");
    lbCat.innerHTML = card.getAttribute("data-cat-label");
    lbCounter.textContent = (current + 1) + " / " + list.length;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }

  function closeLb() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (opener && opener.focus) { opener.focus(); opener = null; }
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      openAt(visibleCards().indexOf(card));
    });
    // role="button" elements don't get Enter/Space synthesized — handle keys
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        openAt(visibleCards().indexOf(card));
      }
    });
  });

  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", function () { openAt(current - 1); });
  document.getElementById("lbNext").addEventListener("click", function () { openAt(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") { closeLb(); return; }
    if (e.key === "ArrowLeft") { openAt(current - 1); return; }
    if (e.key === "ArrowRight") { openAt(current + 1); return; }
    if (e.key === "Tab") {
      // trap focus among the dialog's controls
      var f = [document.getElementById("lbPrev"), document.getElementById("lbNext"), document.getElementById("lbClose")];
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (f.indexOf(document.activeElement) === -1) { e.preventDefault(); first.focus(); }
    }
  });
})();
