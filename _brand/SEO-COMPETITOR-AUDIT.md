# Competitor SEO & Design Audit — neuplumbing.com

> Purpose: document exactly what the reference competitor does wrong so we can prove the new HK site didn't
> just copy the look — it fixed the flaws. Audited via Firecrawl (map + scrape) on the live site.

## Snapshot
- **Who:** Neu Plumbing, Inc. — Pilot Point, TX. **Commercial / K-12 school construction** plumber
  (98 school projects, 10 misc). Founded 2013 (Lorne Neu, Tim Welch, Brad Reiter).
- **Stack:** WordPress + **WPBakery Page Builder** + **Salient theme** + Google Site Kit. Built by LIFT Marketing.
- **Design:** primary `#2D3882`, secondary `#3555FF`, accent `#F9A567` (orange); Manrope headings + Poppins body;
  H1 50px / H2 38px. **Buttons are square (0px radius) with `shadow:none` — flat, dated.** Salient scroll-fades only.

## SEO flaws (evidence → what HK does instead)
1. **Missing meta descriptions** on Home & About (no `<meta name="description">`). Google falls back to footer
   text ("Onsite Hours Monday-Sunday 7am-8pm Contact Us…") as the SERP snippet.
   → **HK:** unique, benefit-driven meta with service + location + phone on every page.
2. **Generic, keyword-less titles:** "Home - Neu Plumbing", "About Us - Neu Plumbing".
   → **HK:** "Commercial & Residential Plumbers in Fort Worth & DFW | HK Plumbing", etc.
3. **Weak H1s:** About page H1 = "About Us"; Home H1 = "Trusted Commercial Plumbing Solutions" (no location).
   → **HK:** one H1 per page with primary keyword + DFW location.
4. **Broken heading hierarchy:** stat numbers and CTAs are marked up as `<h5>`/`<h6>` ("20+ Years of Experience",
   "School Projects", "98"); value props are `<h4>`; and the **"Our Experience / Leaders in the Industry" block
   is duplicated with conflicting numbers** ("In Progress 23" vs "17" on the same page).
   → **HK:** semantic order (one H1 → H2 → H3), numbers in `<span>`/`<p>`, no duplicate/contradictory blocks.
5. **Massive duplicate/thin content:** the same projects exist at `/portfolio/{x}`, `/cool_timeline/{x}`, **and**
   `/project-type/schools` — 200+ near-duplicate pages, most with no unique title/description (keyword
   cannibalization, crawl-budget waste).
   → **HK:** one canonical Projects page; clean, unique project entries; no plugin-generated duplicate archives.
6. **Default WordPress `/sample-page` is published and indexable.** → **HK:** clean static build, no orphan pages.
7. **Author archive indexed:** `/author/michelleliftmarketing-com` (thin content; publicly exposes the agency).
   → **HK:** no author/date archives.
8. **Empty image alt text** (images are lazy SVG placeholders with `alt=""`). → **HK:** descriptive alt everywhere.
9. **Accessibility / trust:** viewport sets `maximum-scale=1, user-scalable=0` (blocks pinch-zoom); credibility
   numbers contradict each other ("20+ years" vs founded 2013 vs "45 years combined").
   → **HK:** zoom allowed; one consistent, accurate set of stats (17+ yrs, 1,000+ projects, 10+ staff).
10. **No LocalBusiness/Service JSON-LD schema** detected (only Site Kit + WPBakery generators).
    → **HK:** full schema suite — Plumber/LocalBusiness, Service, BreadcrumbList, FAQPage, WebSite.

## Design improvements HK makes over them
- Rounded 16–20px **3D cards** with layered depth shadows (vs their flat squares).
- **Glass/blur** sticky header & overlays for crisp content over imagery.
- **View Transitions API** cross-page morphs + scroll-reveal + micro-interactions (vs their basic scroll fade).
- Same professional tone, broader audience (commercial **+ residential + emergency**, not school-only).

## Net
Same trusted, professional commercial feel — but faster, accessible, correctly structured, fully schema'd,
and locally optimized for DFW. Every numbered flaw above maps to a concrete improvement shipped on HK's site.
