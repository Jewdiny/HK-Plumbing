/* HK Plumbing — shared site behavior (all pages) */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Current year in footer */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Sticky header shadow on scroll + mobile nav toggle */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var toggle = document.getElementById("navToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = header.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      /* close the mobile menu after tapping a link */
      header.querySelectorAll(".nav-links a").forEach(function (a) {
        a.addEventListener("click", function () {
          header.classList.remove("nav-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* Scroll-reveal */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else if (reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* Stat count-up (keeps prefix/suffix like "1,000+" or "5★") */
  function animateCount(el) {
    var raw = el.textContent.trim();
    var m = raw.match(/^([\d.,]+)/);
    if (!m) return;
    var target = parseFloat(m[1].replace(/,/g, ""));
    if (!isFinite(target)) return;
    var suffix = raw.slice(m[1].length);
    var dur = 1100, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US") + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var nums = document.querySelectorAll(".stat .num");
  if (!reduce && "IntersectionObserver" in window && nums.length) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); io2.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { io2.observe(el); });
  }

  /* Contact form — submits to FormSubmit.co (no backend needed).
     Leads are delivered to matt.kirkwood@hkplumbingdfw.com. The FIRST submission
     triggers a one-time FormSubmit activation email to that inbox; click it once
     and all future leads arrive automatically. If JS is off, the form's plain
     POST still works. */
  var form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      var hp = form.querySelector('[name="_honey"]');
      if (hp && hp.value) { e.preventDefault(); return; }       // honeypot -> bot
      if (!form.checkValidity()) return;                         // native validation UI

      e.preventDefault();
      var success = document.getElementById("formSuccess");
      var btn = form.querySelector('button[type="submit"]');
      var data = new FormData(form);
      var nameVal = (data.get("name") || "").toString();
      var endpoint = "https://formsubmit.co/ajax/matt.kirkwood@hkplumbingdfw.com";

      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending…"; }

      fetch(endpoint, { method: "POST", headers: { "Accept": "application/json" }, body: data })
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
