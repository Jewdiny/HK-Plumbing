/* HK Plumbing — shared site behavior (all pages) */
(function () {
  "use strict";

  /* Current year in footer */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Sticky header shadow on scroll */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* Mobile nav toggle */
    var toggle = document.getElementById("navToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = header.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  /* Contact form — submits to FormSubmit.co (no backend needed).
     Leads are delivered to matt.kirkwood@hkplumbingdfw.com. The FIRST
     submission triggers a one-time activation email FormSubmit sends to
     that inbox; click it once and all future leads arrive automatically.
     JS posts via FormSubmit's AJAX endpoint so the visitor stays on the
     page; if JS is off, the form's plain action="" POST still works. */
  var form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      // Honeypot: if filled, it's almost certainly a bot — drop it.
      var hp = form.querySelector('[name="_honey"]');
      if (hp && hp.value) { e.preventDefault(); return; }

      if (!form.checkValidity()) return; // let browser show validation UI

      e.preventDefault();
      var success = document.getElementById("formSuccess");
      var btn = form.querySelector('button[type="submit"]');
      var data = new FormData(form);
      var nameVal = (data.get("name") || "").toString();
      var endpoint = "https://formsubmit.co/ajax/matt.kirkwood@hkplumbingdfw.com";

      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending…"; }

      fetch(endpoint, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: data
      })
        .then(function (r) { if (!r.ok) throw new Error("bad status"); return r.json(); })
        .then(function () {
          if (success) {
            success.textContent = "Thanks" + (nameVal ? ", " + nameVal.split(" ")[0] : "") +
              "! Your request is in — we'll call you back shortly. Need help now? Call (817) 439-9157.";
            success.classList.add("show");
          }
          form.reset();
          form.style.display = "none";
        })
        .catch(function () {
          if (success) {
            success.textContent = "Sorry — we couldn't send that just now. Please call us at (817) 439-9157 and we'll help right away.";
            success.classList.add("show");
          }
          if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Send Request"; }
        });
    });
  }
})();
