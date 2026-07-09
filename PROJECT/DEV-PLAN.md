# Dev Plan — Recursive Architecture & Expansion

Recursive decomposition: **Site → Page types → Sections → Components → Tokens.** Build bottom-up
(tokens → base layout → sections → pages), then expand by adding data rows (services/cities/projects).

## Repository layout (target)
```
/ (project root)
├── package.json · .eleventy.js · .gitignore · robots.txt(src) 
├── _brand/                 # brand + SEO deliverables (done)
├── PROJECT/                # this operating system (done)
├── src/
│   ├── _data/              # site.json, services.json, cities.json, projects.json
│   ├── _includes/
│   │   ├── base.njk        # <html>: head, meta, OG, JSON-LD, header, footer, View Transitions
│   │   └── partials/       # header.njk, footer.njk, hero.njk, emergency.njk, contact.njk, schema.njk
│   ├── assets/{css,js,img} # styles.css (tokens+system), main.js, projects.js, reveal/transitions
│   ├── index.njk, services.njk, commercial.njk, new-construction.njk, projects.njk, contact.njk
│   ├── services/{slug}.njk OR services.njk pagination over services.json
│   ├── locations/{slug}.njk OR a single paginated template over cities.json
│   ├── sitemap.njk → sitemap.xml · robots.njk → robots.txt
└── _site/                  # build output (gitignored, deployed)
```

## Build order (matches root plan execution order)
1. **Tokens + base CSS** — port `:root` from `_brand/tokens.css`; reset; typography; buttons; cards (3D);
   header (glass); sections; grids; footer; utilities; `prefers-reduced-motion`; View-Transitions CSS.
2. **Base layout + partials** — `base.njk` with full `<head>` (title/meta/canonical/OG/twitter), JSON-LD
   include, skip-link, header, footer, scripts. Page front-matter supplies title/desc/keyword/schema vars.
3. **Data files** — site.json (NAP/social), services.json (7), cities.json (6), projects.json (18) from CONTENT.md.
4. **Core pages** — Home (hero, about split, services grid, why, featured projects, process, contact),
   Services hub, Commercial, New Construction, Projects (filter+lightbox), Contact.
5. **Service pages** — template renders hero + intro + bullets + related projects + FAQ + Service schema.
6. **City pages** — template renders local hero + service links + nearby projects + NAP + areaServed schema.
7. **JS** — port nav toggle, sticky header, year stamp, FormSubmit AJAX, project filter+lightbox; add
   IntersectionObserver reveals + stat count-ups (all reduced-motion aware).
8. **robots.txt + sitemap.xml** generated from collections.

## Section → component inventory (reuse everywhere)
Hero · Emergency band · Split (media+text) · Card grid (services/projects/why) · Steps · Stats row ·
CTA band · Contact form · FAQ accordion · Breadcrumbs. Components: Button, Card-3D, Badge/Chip, Icon-badge,
Stat, Lightbox, Nav, Footer.

## Expansion protocol (how the site grows later)
- **Add a service:** append a row to `services.json` (+ copy in CONTENT.md, keyword in SEO.md) → page builds itself.
- **Add a city:** append to `cities.json` (+ unique intro paragraph; never boilerplate — competitor flaw #5) → page builds.
- **Add a project:** append to `projects.json` (+ image in `assets/img/projects/`) → appears in grid/lightbox + featured.
- **Add a section/component:** define once in `_includes/partials/`, document term in VOCABULARY.md, reuse.
- Each addition runs the README cycle checklist (schema, H1, canonical, alt, reduced-motion, Lighthouse).

## Quality gates before deploy
Build clean · no broken internal links · one H1/page · canonical+OG+schema present · alt on all images ·
Lighthouse SEO 100 / Perf·A11y·BP ≥ 95 · Rich Results valid · lead form delivers test email.
