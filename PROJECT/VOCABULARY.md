# Vocabulary Index (VIS-lite)

One term, one meaning. Use these names in templates, CSS classes, and data so the team stays congruent.

## Page types
- **Core page** — Home, Services hub, Commercial, New Construction, Projects, Contact.
- **Service page** — one per service (e.g. `water-heater-repair`), targets one primary long-tail intent.
- **City page / Location page** — `locations/{city}`, targets `plumber in {City} TX`.

## Sections (reusable blocks)
- **Topbar** — thin utility bar (address + phone + social).
- **Header / Nav** — sticky glass header with logo, nav links, phone, "Free Quote" CTA, mobile toggle.
- **Hero** — page-opening band; `hero--photo` variant has background image + overlay.
- **Emergency band** — high-contrast 24/7 call-to-action strip.
- **Split** — two-column media + text section.
- **Card grid** — `svc-grid` (services), `grid` (projects), `why-grid` (value props).
- **Steps** — numbered process row.
- **Contact section** — info column + lead form (`#contact`).
- **Footer** — brand + contact + services columns + bottom bar.

## Components
- **Button** — `.btn` with `.btn-primary` (navy→blue gradient, glow), `.btn-ghost`, `.btn-outline`.
- **Card 3D** — `.card`/`.svc-card`: rounded 16–20px, gradient surface, `--shadow-3d`, hover lift.
- **Badge / chip** — pill labels (trust badges, project category chips).
- **Icon badge** — rounded square holding an inline SVG icon.
- **Stat** — number + label (counts up on reveal).
- **Lightbox** — fullscreen project viewer (projects page).

## Motion terms
- **View transition** — cross-page morph via View Transitions API.
- **Reveal** — IntersectionObserver fade-up on scroll (`.reveal` + `.is-visible`).
- **Lift** — hover `translateY(-4px)` + shadow upgrade.

## Data terms (in `src/_data/`)
- **site** — global NAP/social/meta. **service** — a services.json entry. **project** — projects.json entry.
- **city** — cities.json entry. **areaServed** — schema list of cities.
