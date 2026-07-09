# HK Plumbing Site — Project Operating System

A **right-sized** application of the *Autonomous Recursive Development & Design Expansion Framework* to a
local-business marketing site. We keep the framework's living layers (Vocabulary, Theses, Decisions) and a
recursive Dev Plan, but scope domains to what this project needs.

## In-scope domains
Frontend (static) · Design System · SEO · Content · Accessibility · Performance · DevOps/Deploy.

## Out-of-scope (declared)
Database, API, Auth, Realtime, Payments, Multi-region, ML, Mobile apps — a static marketing site needs none.
(Lead capture is a third-party form post; no backend.)

## Living layer (this folder)
- `VOCABULARY.md` — VIS-lite: shared terms for pages/sections/components so naming stays congruent.
- `THESES.md` — PTE-lite: falsifiable design/SEO/perf principles every page must honor.
- `DECISIONS.md` — CIL-lite: dated decision log (why we chose 11ty, staging, etc.).
- `DEV-PLAN.md` — recursive page → section → component decomposition + expansion protocol.

## Build & deploy at a glance
- **Stack:** Eleventy (Nunjucks templates + JSON data) → pure static HTML in `_site/`.
- **Source:** `src/` (pages, `_includes/`, `_data/`, `assets/`). **Output:** `_site/` (deployed).
- **Deploy:** SSH to cPanel (`hkplumbingdfw192`), full backup → stage on subdomain → owner review →
  cutover to web root → remove WordPress → robots/sitemap/redirects → smoke-test. See root plan file §8.

## Cycle completion checklist (per build cycle)
- [ ] New terms added to VOCABULARY.md  · [ ] Theses still hold (or updated)
- [ ] Decisions logged  · [ ] Every page: one H1, canonical, OG, schema, alt text, reduced-motion safe
- [ ] `npm run build` clean  · [ ] Lighthouse SEO 100 / Perf·A11y·BP ≥ 95  · [ ] Rich Results valid
