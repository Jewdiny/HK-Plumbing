# Decision Log (CIL-lite)

- **D1 — Static site via Eleventy (11ty).** *Why:* ~25 pages with shared head/header/footer/schema + data-driven
  service & city pages; hand-authoring is error-prone. 11ty outputs pure static HTML (fast, cheap to host on
  cPanel, ideal for SEO). *Alternatives:* keep WordPress (slow, the thing we're leaving); hand-coded HTML
  (repetition, drift). *Revisit if:* owner wants a CMS for non-technical editing later.
- **D2 — Keep brand navy+blue; elevate, don't recolor.** *Why:* existing HK palette is strong and recognizable;
  competitor proves orange/flat is beatable on polish, not hue. Warm accent (`--accent`) defined but optional.
- **D3 — View Transitions API for cross-page motion.** *Why:* native, fast, no framework; smoother than the
  competitor's basic scroll fade. *Fallback:* plain navigation where unsupported (progressive enhancement).
- **D4 — Full SEO build (service + city pages).** *Why:* maximize long-tail ranking surface; the competitor
  leaves local intent on the table. *Owner-confirmed.*
- **D5 — Deploy = backup → stage → review → cutover → remove WP.** *Why:* live site takes phone/form leads;
  zero-downtime + rollback. *Owner-confirmed.*
- **D6 — Lead form stays FormSubmit.co for launch.** *Why:* already working to matt.kirkwood@hkplumbingdfw.com;
  no backend needed. *Revisit if:* owner wants spam control / CRM integration.
- **D7 — Security: SSH private key never stored in project.** Lives only in `~/.ssh` during deploy; owner to
  rotate the pasted key post-launch (it's in chat history).
